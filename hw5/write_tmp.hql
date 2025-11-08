SET hive.execution.engine=mr;
insert overwrite table belincoln_hw51_hbase
select origin_name,
       clear_delays,
       fog_delays,
       rain_delays,
       snow_delays,
       hail_delays,
       thunder_delays,
       tornado_delays from belincoln_hw51;