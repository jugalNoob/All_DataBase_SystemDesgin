import crypto from "crypto";

export const cryptoimp = (userfind) => {

    return crypto
        .createHash("sha256")
        .update(JSON.stringify(userfind))
        .digest("hex");
};


export const Compare = (clientETag, etag) => {

    return clientETag === etag;
};