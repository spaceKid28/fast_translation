// val textsFile = sc.textFile("sample.txt")
// val words = textsFile.flatMap(line => line.split(" "))
// val wordCounts = words.map(word => (word, 1)).reduceByKey(_ + _)
// val counts = wordCounts.sortBy(_._2, ascending = false)

// counts.saveAsTextFile("sbl_spark_wc")

val textsFile = sc.textFile("sample.txt")
val words = textsFile.flatMap(line => line.split(" "))
// Use countByValue()
val wordCounts = words.countByValue()
val counts = sc.parallelize(wordCounts.toSeq.sortBy(-_._2))
counts.saveAsTextFile("sbl_spark_wc")

// Old (commented out code from slides)
// Pros: keeps data as a RDD. Con: It is more verbose and requires a shuffle

// New code (uncommented, and uses countByValue())
// Pro: Very Concise, single line of code Con: Not great on large data sets