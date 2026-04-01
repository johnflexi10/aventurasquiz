class MapGenerator {
            constructor(width, height) {
                this.width = width;
                this.height = height;
                this.tileSize = 40;
            }

            generate(level) {
                const map = [];
                const rooms = [];
                const doors = [];
                const boxes = []; // Normal question boxes
                const goldenBoxes = []; // Golden bonus boxes
                const jokerBoxes = []; // Joker help boxes
                const riddles = []; // Riddle boxes
                const obstacles = [];

                // Initialize with walls
                for (let y = 0; y < this.height; y++) {
                    map[y] = [];
                    for (let x = 0; x < this.width; x++) {
                        map[y][x] = 1;
                    }
                }

                // Room generation parameters based on level
                const roomCount = Math.min(4 + Math.floor(level * 0.8), 10);
                const minRoomSize = 4;
                const maxRoomSize = Math.min(6 + Math.floor(level / 2), 10);

                // Generate rooms
                for (let i = 0; i < roomCount; i++) {
                    const w = minRoomSize + Math.floor(Math.random() * (maxRoomSize - minRoomSize));
                    const h = minRoomSize + Math.floor(Math.random() * (maxRoomSize - minRoomSize));
                    const x = 2 + Math.floor(Math.random() * (this.width - w - 4));
                    const y = 2 + Math.floor(Math.random() * (this.height - h - 4));

                    let overlap = false;
                    for (let ry = y - 1; ry < y + h + 1; ry++) {
                        for (let rx = x - 1; rx < x + w + 1; rx++) {
                            if (map[ry] && map[ry][rx] === 0) overlap = true;
                        }
                    }

                    if (!overlap) {
                        for (let ry = y; ry < y + h; ry++) {
                            for (let rx = x; rx < x + w; rx++) {
                                map[ry][rx] = 0;
                            }
                        }
                        rooms.push({ x, y, w, h, cx: Math.floor(x + w/2), cy: Math.floor(y + h/2) });
                    }
                }

                // Connect rooms with corridors
                for (let i = 0; i < rooms.length - 1; i++) {
                    const r1 = rooms[i];
                    const r2 = rooms[i + 1];
                    
                    if (Math.random() > 0.5) {
                        this.carveHorizontal(map, r1.cx, r2.cx, r1.cy);
                        this.carveVertical(map, r1.cy, r2.cy, r2.cx);
                    } else {
                        this.carveVertical(map, r1.cy, r2.cy, r1.cx);
                        this.carveHorizontal(map, r1.cx, r2.cx, r2.cy);
                    }

                    // Add door at connection point
                    const doorX = Math.floor((r1.cx + r2.cx) / 2);
                    const doorY = Math.floor((r1.cy + r2.cy) / 2);
                    if (map[doorY] && map[doorY][doorX] === 0) {
                        doors.push({ x: doorX, y: doorY, open: false, id: i, type: 'door' });
                    }
                }

                // Add extra doors
                const extraDoors = Math.min(level, 4);
                for (let i = 0; i < extraDoors; i++) {
                    const r1 = rooms[Math.floor(Math.random() * rooms.length)];
                    const r2 = rooms[Math.floor(Math.random() * rooms.length)];
                    if (r1 !== r2) {
                        const midX = Math.floor((r1.cx + r2.cx) / 2);
                        const midY = Math.floor((r1.cy + r2.cy) / 2);
                        if (map[midY] && map[midY][midX] === 0) {
                            const exists = doors.some(d => d.x === midX && d.y === midY);
                            if (!exists) {
                                doors.push({ x: midX, y: midY, open: false, id: doors.length, type: 'door' });
                            }
                        }
                    }
                }

                // Determine start and exit
                const startX = rooms[0].cx;
                const startY = rooms[0].cy;
                const exitX = rooms[rooms.length - 1].cx;
                const exitY = rooms[rooms.length - 1].cy;

                // Add boxes based on level
                const boxCount = Math.max(2, Math.min(level + 1, 6));
                
                // Level 1: At least 1 normal box
                // Level 3: 1 normal, 1 golden, 1 joker
                // Other levels: Mix of boxes
                
                let normalBoxTarget = boxCount;
                let goldenBoxTarget = 0;
                let jokerBoxTarget = 0;

                if (level === 1) {
                    normalBoxTarget = Math.max(2, boxCount);
                } else if (level === 3) {
                    normalBoxTarget = 1;
                    goldenBoxTarget = 1;
                    jokerBoxTarget = 1;
                } else if (level >= 4) {
                    goldenBoxTarget = Math.floor(level / 3);
                    jokerBoxTarget = Math.floor(level / 4);
                    normalBoxTarget = Math.max(2, boxCount - goldenBoxTarget - jokerBoxTarget);
                }

                // Place normal boxes
                this.placeBoxes(map, rooms, doors, boxes, normalBoxTarget, 'normal', startX, startY, exitX, exitY);

                // Place golden boxes
                this.placeBoxes(map, rooms, doors, goldenBoxes, goldenBoxTarget, 'golden', startX, startY, exitX, exitY);

                // Place joker boxes
                this.placeBoxes(map, rooms, doors, jokerBoxes, jokerBoxTarget, 'joker', startX, startY, exitX, exitY);

                // Add obstacles for higher levels
                if (level > 2) {
                    const obstacleCount = Math.min(level * 2, 15);
                    for (let i = 0; i < obstacleCount; i++) {
                        const ox = 2 + Math.floor(Math.random() * (this.width - 4));
                        const oy = 2 + Math.floor(Math.random() * (this.height - 4));
                        if (map[oy][ox] === 0 && 
                            !(ox === startX && oy === startY) && 
                            !(ox === exitX && oy === exitY) &&
                            !this.isOccupied(ox, oy, doors, boxes, goldenBoxes, jokerBoxes, riddles)) {
                            obstacles.push({ x: ox, y: oy, isLogic: false, solved: false });
                        }
                    }
                }

                // Level 5+: Add logic trap
                if (level >= 5) {
                    this.placeLogicTrap(map, obstacles, exitX, exitY, startX, startY);
                }

                return { map, rooms, doors, boxes, goldenBoxes, jokerBoxes, riddles, obstacles, startX, startY, exitX, exitY };
            }

            placeBoxes(map, rooms, doors, boxArray, count, type, startX, startY, exitX, exitY) {
                let placed = 0;
                let attempts = 0;
                
                while (placed < count && attempts < 100) {
                    attempts++;
                    const room = rooms[Math.floor(Math.random() * (rooms.length - 2)) + 1]; // Middle rooms
                    const bx = room.cx + Math.floor(Math.random() * 3) - 1;
                    const by = room.cy + Math.floor(Math.random() * 3) - 1;
                    
                    if (map[by] && map[by][bx] === 0 &&
                        !(bx === startX && by === startY) &&
                        !(bx === exitX && by === exitY) &&
                        !this.isOccupied(bx, by, doors, [], [], [], [])) {
                        
                        const exists = boxArray.some(b => b.x === bx && b.y === by);
                        if (!exists) {
                            boxArray.push({
                                x: bx,
                                y: by,
                                type: type,
                                solved: false,
                                id: placed
                            });
                            placed++;
                        }
                    }
                }
            }

            placeLogicTrap(map, obstacles, exitX, exitY, startX, startY) {
                const possiblePositions = [];
                
                for (let dy = -2; dy <= 2; dy++) {
                    for (let dx = -2; dx <= 2; dx++) {
                        if (Math.abs(dx) + Math.abs(dy) === 2) {
                            const tx = exitX + dx;
                            const ty = exitY + dy;
                            if (map[ty] && map[ty][tx] === 0) {
                                const distToStart = Math.abs(tx - startX) + Math.abs(ty - startY);
                                if (distToStart > 5) {
                                    possiblePositions.push({ x: tx, y: ty });
                                }
                            }
                        }
                    }
                }

                if (possiblePositions.length > 0) {
                    const pos = possiblePositions[Math.floor(Math.random() * possiblePositions.length)];
                    obstacles.push({ 
                        x: pos.x, 
                        y: pos.y, 
                        isLogic: true,
                        solved: false 
                    });
                }
            }

            isOccupied(x, y, doors, boxes, goldenBoxes, jokerBoxes, riddles) {
                return doors.some(d => d.x === x && d.y === y) ||
                       boxes.some(b => b.x === x && b.y === y) ||
                       goldenBoxes.some(b => b.x === x && b.y === y) ||
                       jokerBoxes.some(b => b.x === x && b.y === y) ||
                       riddles.some(r => r.x === x && r.y === y);
            }

            carveHorizontal(map, x1, x2, y) {
                for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
                    if (y >= 0 && y < this.height && x >= 0 && x < this.width) {
                        map[y][x] = 0;
                    }
                }
            }

            carveVertical(map, y1, y2, x) {
                for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
                    if (y >= 0 && y < this.height && x >= 0 && x < this.width) {
                        map[y][x] = 0;
                    }
                }
            }
        }


module.exports = MapGenerator;;

