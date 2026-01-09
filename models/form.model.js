const fs = require("fs");

exports.save = (data) => {
    const record = {
        ...data,
        fecha: new Date().toISOString()
    };

    fs.writeFileSync(
        "datos.json",
        JSON.stringify(record, null, 2)
    );

    return record;
};
