CREATE TABLE belincoln_hw51
    STORED AS ORC
AS
SELECT
    origin_name,
    AVG(fog_delay)      AS fog_delays,
    AVG(rain_delay)     AS rain_delays,
    AVG(snow_delay)     AS snow_delays,
    AVG(hail_delay)     AS hail_delays,
    AVG(thunder_delay)  AS thunder_delays,
    AVG(tornado_delay)  AS tornado_delays,
    AVG(clear_delay)    AS clear_delays
FROM flights_and_weather
GROUP BY origin_name;