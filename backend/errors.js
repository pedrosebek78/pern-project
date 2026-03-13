export class NotFoundErr extends Error {
    constructor(message) {
        super(message)
        this.status = Number(process.env.NOT_FOUND_STATUS_CODE)
    }
}

export class BadReqErr extends Error {
    constructor(message) {
        super(message)
        this.status = Number(process.env.BAD_REQ_STATUS_CODE)
    }
}