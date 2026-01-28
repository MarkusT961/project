enum ErrorName {
    AUTHOR_ALL_READY_INSERT = "AUTHOR_ALL_READY_INSERT"
}

enum Status {
    OK = "OK",
    KO = "KO"
}

export class ResponseHTTP {
    status?: Status;
    data?: string | object;

    constructor(status: Status, data:string | object) {
        this.status = status;
        this.data = data;
    }

    public static OK = (data?: string | object) => {
        return {
            status: Status.OK,
            data
        }
    }
    public static KO = (data?: ErrorName) => {
        return {
            status: Status.KO,
            data
        }
    }
}