import { TypeAttributeKind } from "./TypeAttributes.js";

class JSONSchemaOneOfTypeAttributeKind extends TypeAttributeKind<true> {
    public constructor() {
        super("jsonSchemaOneOf");
    }

    public appliesToTypeKind(kind: string): boolean {
        return kind === "union";
    }

    public get inIdentity(): boolean {
        return true;
    }

    public combine(_: true[]): true {
        return true;
    }

    public makeInferred(_: true): true {
        return true;
    }

    public stringify(_: true): string {
        return "oneOf";
    }
}

export const jsonSchemaOneOfTypeAttributeKind: TypeAttributeKind<true> =
    new JSONSchemaOneOfTypeAttributeKind();
