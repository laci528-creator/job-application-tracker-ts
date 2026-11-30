import { describe, it, expect } from "vitest";
import { fetchValidatedData } from "./mockApi";

function isNumber(value: unknown): value is number {
    return typeof value === "number";
}

function isString(value: unknown): value is string {
    return typeof value === "string";
}


describe("fetchValidatedData", () => {

    it("should return valid data", async () => {

        // Arrange
        const data = 42;

        // Act
        const result = await fetchValidatedData(data, isNumber);

        // Assert
        expect(result).toBe(42);

    });


    it("should resolve with valid string data", async () => {

        // Arrange
        const data = "Hello TypeScript";

        // Act
        const result = fetchValidatedData(data, isString);

        // Assert
        await expect(result).resolves.toBe("Hello TypeScript");

    });

    it("should reject invalid number data", async () => {

        // Arrange
        const data = "42";

        // Act
        const result = fetchValidatedData(data, isNumber);

        // Assert
        await expect(result).rejects.toThrow("Invalid API response");

    });

});