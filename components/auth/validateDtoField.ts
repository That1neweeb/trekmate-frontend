import { validateSync, type ValidationError } from "class-validator";

type DtoConstructor<T extends object> = new () => T;

export function validateDtoField<T extends object, K extends keyof T>(
    DtoClass: DtoConstructor<T>,
    field: K,
    values: Partial<T>,
): true | string {
    const dto = Object.assign(new DtoClass(), values);
    const error = validateSync(dto).find(
        (validationError: ValidationError) => validationError.property === String(field),
    );
    const message = error?.constraints ? Object.values(error.constraints)[0] : undefined;

    return message ?? true;
}
