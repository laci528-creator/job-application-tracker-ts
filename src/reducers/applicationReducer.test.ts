import { describe, it, expect, beforeEach } from "vitest";
import { applicationReducer } from "./applicationReducer";
import type { JobApplication } from "../types/JobApplication";

describe("applicationReducer", () => {

    let initialState: JobApplication[];

    beforeEach(() => {

        initialState = [{
            id: 1,
            company: "Company A",
            position: "Software Engineer",
            status: "applied",
            notes: "junior position",
        },
        {
            id: 2,
            company: "Company B",
            position: "Frontend Developer",
            status: "interview",
            notes: null,
        }];

    });

    it("should handle 'add' action", () => {

        const newApplication: JobApplication = {
            id: 3,
            company: "Company C",
            position: "Backend Developer",
            status: "offer",
            notes: "senior position",
        };


        const addedJob = { type: "add", data: newApplication } as const;
        const newState = applicationReducer(initialState, addedJob);
        expect(newState).toHaveLength(3);
        expect(newState[2]).toEqual(newApplication);
        expect(newState[0]).toEqual(initialState[0]);
        expect(newState[1]).toEqual(initialState[1]);
        expect(initialState).toHaveLength(2);
        expect(newState).not.toBe(initialState);

    });

    it("should handle 'delete' action", () => {

        const newState = applicationReducer(initialState, { type: "delete", data: 1 });
        expect(newState).toHaveLength(1);
        expect(newState[0]).toEqual(initialState[1]);
        expect(newState[0].id).not.toBe(1);
        expect(initialState).toHaveLength(2);
        expect(newState).not.toBe(initialState);

    });

    it("should handle 'update' action", () => {

        const changes = { company: "Company A Updated", position: "Senior Software Engineer" };
        const newState = applicationReducer(initialState, { type: "update", data: { id: 1, changes } });
        expect(newState).toHaveLength(2);
        expect(newState[0].company).toBe("Company A Updated");
        expect(newState[0].position).toBe("Senior Software Engineer");
        expect(newState[1]).toEqual(initialState[1]);

        expect(newState[0].id).toBe(1);
        expect(newState[0].status).toBe("applied");
        expect(newState[0].notes).toBe("junior position");

        expect(initialState[0].company).toBe("Company A");
        expect(initialState[0].position).toBe("Software Engineer");

        expect(newState[0]).not.toBe(initialState[0]);
        expect(newState[1]).toBe(initialState[1]);

        expect(newState).not.toBe(initialState);


    });

    it("should handle 'updateStatus' action", () => {

        const newState = applicationReducer(initialState, { type: "updateStatus", data: { id: 1, newStatus: "offer" } });

        expect(newState).toHaveLength(2);
        expect(newState[0].status).toBe("offer");
        expect(newState[1]).toEqual(initialState[1]);
        expect(initialState[0].status).toBe("applied");
        expect(newState).not.toBe(initialState);

        expect(newState[0]).not.toBe(initialState[0]);
        expect(newState[1]).toBe(initialState[1]);

    });

    it("should not remove any application if ID does not exist", () => {

        // Arrange
        const id = 99;

        // Act

        const newArray = applicationReducer(initialState, { type: "delete", data: id });

        // Assert

        expect(newArray).toHaveLength(2);
        expect(newArray).toEqual(initialState);
        expect(newArray).not.toBe(initialState);
        expect(newArray[0]).toBe(initialState[0]);
        expect(newArray[1]).toBe(initialState[1]);
        expect(initialState).toHaveLength(2);


    });

    it("should not update any application if ID does not exist", () => {

        // Arrange
        const id = 99;
        const changes = {
            company: "Updated Company"
        };

        // Act
        const newArray = applicationReducer(initialState, { type: "update", data: { id, changes } });

        // Assert
        expect(newArray).toHaveLength(2);
        expect(newArray).toEqual(initialState);
        expect(newArray).not.toBe(initialState);
        expect(newArray[0]).toBe(initialState[0]);
        expect(newArray[1]).toBe(initialState[1]);
        expect(initialState).toHaveLength(2);

    });

    it("should not update any status if ID does not exist", () => {

        // Arrange
        const id = 99;
        const newStatus = "offer";

        // Act
        const newArray = applicationReducer(initialState, { type: "updateStatus", data: { id, newStatus } });

        // Assert
        expect(newArray).toHaveLength(2);
        expect(newArray).toEqual(initialState);
        expect(newArray).not.toBe(initialState);
        expect(newArray[0]).toBe(initialState[0]);
        expect(newArray[1]).toBe(initialState[1]);
        expect(initialState).toHaveLength(2);
        expect(initialState[0].status).toBe("applied");
        expect(initialState[1].status).toBe("interview");

    });

});