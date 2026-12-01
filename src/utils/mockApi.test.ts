import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";
import { fetchValidatedData } from "./mockApi";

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