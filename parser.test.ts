import { addSet, calcExerciseTotal, endWorkout, modifySet, newExercise, newWorkout } from './parser';
import type {Exercise, Set, Workout} from "./parser";
import { expect, test, describe } from "bun:test";


describe("Basic Exercise Operations", () => {
    test("Create Basic Bench", () => {
        expect(newExercise("Bench Press")).toEqual({
            name: "Bench Press",
            sets: [],
        })
    })

    test("Add Working Set to Basic Bench", () => {
        let exr = newExercise("Bench Press");
        addSet(exr, 100, 12, 8);
        expect(exr).toEqual({
            name: "Bench Press",
            sets: [{ weight: 100, reps: 12, rpe: 8, isWarmup: false }],
        })
    })

    test("Add Warmup Set to Basic Bench", () => {
        let exr = newExercise("Bench Press");
        addSet(exr, 60, 5, undefined, true);
        expect(exr).toEqual({
            name: "Bench Press",
            sets: [{ weight: 60, reps: 5, rpe: -1, isWarmup: true }],
        })
    })

    test("Edit Set", () => {
        let exr: Exercise = {
            name: "Bench Press",
            sets: [{ weight: 60, reps: 5, rpe: -1, isWarmup: true }],
        }
        modifySet(exr, 0, {weight: 70});
        modifySet(exr, 0, {reps: 6, rpe: 8});
        modifySet(exr, 0, {isWarmup: false});
        expect(exr).toEqual({
            name: "Bench Press",
            sets: [{ weight: 70, reps: 6, rpe: 8, isWarmup: false }],
        })
    })
})

describe("Exercise Calculations", () => {
    test("Calc Total", () => {
        let exr = newExercise("Bench Press");
        addSet(exr, 20, 10, -1, true);
        addSet(exr, 50, 1);
        addSet(exr, 60, 2);
        addSet(exr, 70, 3);
        expect(calcExerciseTotal(exr)).toBe(380);
    })
})

describe("Workout Functions", () => {
    test("Basic Workout Creation and Ending", () => {
        let wkout = newWorkout(() => 1, "My Workout", () => 2, [newExercise("Bench Press")])
        expect(wkout).toEqual({
            id: 1,
            title: "My Workout",
            start: 2,
            end: -1,
            exercises: [{name: "Bench Press", sets: []}]
        })

        endWorkout(wkout, () => 2);

        expect(wkout.end).toBe(2);
        
    })
})
