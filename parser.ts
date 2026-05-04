export interface Set {
    weight: number;
    reps: number;
    rpe: number;
    isWarmup: boolean;
}

export interface Exercise {
    name: string;
    sets: Set[];
}

export interface Workout {
    id: number;
    title: string;
    start: number; // both epoch format
    end: number;
    exercises: Exercise[];
}

export const addSet = (exr: Exercise, weight: number, reps: number, rpe: number = -1, isWarmup: boolean = false) => {
    exr.sets.push({ weight, reps, rpe, isWarmup });
}

export const delSet = (exr: Exercise, idx: number): boolean => {
    if (idx < exr.sets.length) {
        exr.sets = exr.sets.filter((_, setIdx) => setIdx != idx);
        return true;
    } 
    return false;
}

export const modifySet = (exr: Exercise, idx: number, modification: {weight?:number, reps?:number, rpe?:number, isWarmup?:boolean}) => {
    const existing = exr.sets[idx];
    if (existing !== undefined) {
        exr.sets[idx] = { ...existing, ...modification };
    }
}

export const newExercise = (name: string, sets: Set[] = []): Exercise => {
    return { name, sets};
}

export const set = (weight: number, reps: number, rpe: number = -1, isWarmup: boolean = false): Set => {
    return {weight, reps, rpe, isWarmup}
}

export const calcExerciseTotal = (exr: Exercise): number => {
    //return exr.sets.reduce((total, set) => total + set.weight * set.reps, 0);
    return exr.sets.filter(({isWarmup}) => !isWarmup).reduce((total, {weight, reps}) => total+ (weight * reps), 0);
};

export const newWorkout = (idGen: () => number, title: string, timeGen: () => number, exercises: Exercise[] = []): Workout => {
    return {
        id: idGen(),
        title,
        start: timeGen(),
        end: -1,
        exercises,
    }
}

export const endWorkout = (workout: Workout, timeGen: () => number) => {
    workout.end = timeGen();
}
