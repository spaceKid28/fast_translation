create external table belincoln_hw51_hbase (
                                               origin_name string,
                                               clear_delays double,
                                               fog_delays double,
                                               rain_delays double,
                                               snow_delays double,
                                               hail_delays double,
                                               thunder_delays double,
                                               tornado_delays double)
    STORED BY 'org.apache.hadoop.hive.hbase.HBaseStorageHandler'
        WITH SERDEPROPERTIES (
        'hbase.columns.mapping' = ':key,delay:clear_delays,delay:fog_delays,delay:rain_delays,delay:snow_delays,delay:hail_delays,delay:thunder_delays,delay:tornado_delays'
        )
    TBLPROPERTIES ('hbase.table.name' = 'belincoln_hw51_hbase');

insert overwrite table belincoln_hw51_hbase
select origin_name,
       clear_delays,
       fog_delays,
       rain_delays,
       snow_delays,
       hail_delays,
       thunder_delays,
       tornado_delays from belincoln_hw51;