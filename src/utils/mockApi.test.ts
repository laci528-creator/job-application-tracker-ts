import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";
import { fetchValidatedData, fetchApplications } from "./mockApi";

import { isJobApplicationArray } from "./validation";

function isNumber(value: unknown): value is number {
    return typeof value === "number";
}

function isString(value: unknown): value is string {
    return typeof value === "string";
}


describe("fetchValidatedData", () => {

    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    // Tesztek

    it("should return valid data", async () => {

        // Arrange
        const data = 42;

        // Act
        const result = fetchValidatedData(data, isNumber);

        await vi.advanceTimersByTimeAsync(1500);

        // Assert
        await expect(result).resolves.toBe(42);


    });


    it("should resolve with valid string data", async () => {

        // Arrange
        const data = "Hello TypeScript";

        // Act
        const result = fetchValidatedData(data, isString);

        await vi.advanceTimersByTimeAsync(1500);

        // Assert
        await expect(result).resolves.toBe("Hello TypeScript");

    });

    it("should reject invalid number data", async () => {

        // Arrange
        const data = "42";

        // Act
        const result = fetchValidatedData(data, isNumber);

        // Assert
        const assertion = expect(result).rejects.toThrow("Invalid API response");

        await vi.advanceTimersByTimeAsync(1500);

        await assertion;

    });




});


describe("fetchApplications", () => {

    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("should return a valid array of job applications", async () => {

        // Act
        const result = fetchApplications();

        await vi.advanceTimersByTimeAsync(1500);

        const data = await result;

        expect(isJobApplicationArray(data)).toBe(true);

        // Assert
        expect(isJobApplicationArray(data)).toBe(true);

        expect(data).toHaveLength(2);

        expect(data[0]).toMatchObject({
            id: 1,
            company: "Company A",
            position: "Software Engineer",
            status: "applied",
            notes: "junior position",
        });

        expect(data[1]).toMatchObject({
            id: 2,
            company: "Company B",
            position: "Frontend Developer",
            status: "interview",
            notes: null,
        });


    });

});