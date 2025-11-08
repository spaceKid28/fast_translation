// file: `app/app.js`
"use strict";
const express = require("express");
const mustache = require("mustache");
const filesystem = require("fs");
require("dotenv").config();
const port = Number(process.argv[2]) || 3000;
const hbase = require("hbase");

const url = new URL(process.argv[3] || "http://localhost:8080/");

const hclient = hbase({
    host: url.hostname,
    path: url.pathname || "/",
    port: parseInt(url.port) || (url.protocol === "https:" ? 443 : 80),
    protocol: url.protocol.slice(0, -1),
    encoding: "latin1",
});

function counterToNumber(c) {
    if (typeof c === "string") return Number(c);
    try {
        return Number(Buffer.from(c, "latin1").readBigInt64BE());
    } catch (error) {
        return Number(Buffer.from(c, "latin1").toString());
    }
}

function rowToMap(row) {
    const stats = {};
    (row || []).forEach(function (item) {
        stats[item["column"]] = counterToNumber(item["$"]);
    });
    return stats;
}

const app = express(); // <-- fixed: declare app before use
app.use(express.static("public"));

app.get("/delays.html", function (req, res) {
    const originName = req.query["origin_name"];
    if (!originName) {
        res.status(400).send("Missing required parameter: origin_name");
        return;
    }

    hclient
        .table("belincoln_hw51_airport_delays")
        .row(originName)
        .get(function (err, cells) {
            if (err) {
                console.error("Error retrieving row:", err);
                const template = filesystem.readFileSync("result.mustache").toString();
                const html = mustache.render(template, {
                    origin: originName,
                    year: "-",
                    clear_dly: " - ",
                    fog_dly: " - ",
                    rain_dly: " - ",
                    snow_dly: " - ",
                    hail_dly: " - ",
                    thunder_dly: " - ",
                    tornado_dly: " - ",
                });
                res.send(html);
                return;
            }

            const weatherInfo = rowToMap(cells);

            function weather_delay(weather) {
                const candidates = [
                    `delay:${weather}_delays`,
                    `${weather}_delays`,
                    `delay:${weather}_delay`,
                    `${weather}_delay`,
                ];
                for (const k of candidates) {
                    const v = weatherInfo[k];
                    if (v !== undefined && v !== null && !Number.isNaN(Number(v))) {
                        return v;
                    }
                }
                return " - ";
            }

            const template = filesystem.readFileSync("result.mustache").toString();
            const html = mustache.render(template, {
                origin: originName,
                year: "-",
                clear_dly: weather_delay("clear"),
                fog_dly: weather_delay("fog"),
                rain_dly: weather_delay("rain"),
                snow_dly: weather_delay("snow"),
                hail_dly: weather_delay("hail"),
                thunder_dly: weather_delay("thunder"),
                tornado_dly: weather_delay("tornado"),
            });
            res.send(html);
        });
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});