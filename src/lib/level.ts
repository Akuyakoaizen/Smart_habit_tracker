export function addXP(currentPoints: number, earnedPoints: number) {
const newPoints = currentPoints + earnedPoints;
const newLevel = Math.floor(Math.sqrt(newPoints / 100)) + 1; // Example leveling formula
return { newPoints, newLevel };
}