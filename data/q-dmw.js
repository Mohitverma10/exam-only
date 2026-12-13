(window.QUIZ=window.QUIZ||{}).dmw={
'1-1':[
['KDD stands for:',['Knowledge Discovery in Databases','Key Data Distribution','Kernel Data Design','Knowledge Data Deletion'],'KDD.'],
['Which step comes just before data mining in the KDD process?',['Data transformation','Pattern evaluation','Knowledge presentation','Data deletion'],'Cleaning → integration → selection → transformation → mining.']],
'1-2':[
['Filling missing values with the attribute mean is part of:',['Data cleaning','Data reduction','Pattern evaluation','OLAP'],'Cleaning.'],
['Min-max normalise 60 to [0, 1] when min = 20 and max = 100. The result is:',['0.5','0.6','0.4','0.8'],'(60 − 20)/(100 − 20) = 40/80 = 0.5.']],
'2-1':[
['ATM withdrawals and ticket bookings are examples of:',['OLTP','OLAP','A data mart','KDD'],'Roz ke transactions.'],
['OLAP systems mainly work with:',['Historical, summarised data','Single current transactions only','Images','Source code'],'Analysis ke liye.']],
'2-2':[
['Which word is NOT part of Inmon’s data warehouse definition?',['Volatile','Subject-oriented','Integrated','Time-variant'],'Warehouse non-volatile hota hai.'],
['A data mart is:',['A subset of a warehouse for one department','A shopping website','An OLTP system','A data mining algorithm'],'Sales mart, HR mart.']],
'2-3':[
['A schema with one fact table joined to denormalised dimension tables is the:',['Star schema','Snowflake schema','Fact constellation','Network schema'],'Star.'],
['Going from yearly sales to monthly sales is:',['Drill-down','Roll-up','Slice','Pivot'],'Zyada detail = drill-down.']],
'3-1':[
['DMQL is based on:',['SQL','Java','HTML','Assembly'],'SQL jaisa.'],
['Concept hierarchies such as city → state → country belong to which primitive?',['Background knowledge','Presentation','Task-relevant data','Interestingness measures'],'Background knowledge.']],
'3-2':[
['Out of 5 transactions, 3 contain {Diaper, Beer} and 4 contain Diaper. What is the confidence of Diaper → Beer?',['75%','60%','80%','100%'],'3/4 = 75%. (Support = 3/5 = 60%.)'],
['The Apriori property says:',['Every subset of a frequent itemset is frequent','Every itemset is frequent','Large itemsets are always frequent','Support can exceed 100%'],'Isliye infrequent subset wale candidates prune.']],
'4-1':[
['ID3 chooses the splitting attribute with the highest:',['Information gain','Entropy','Gini impurity','Number of values'],'Max gain.'],
['The entropy of a set with 9 "yes" and 5 "no" is about:',['0.940','0','1.5','0.246'],'H = 0.940; 0.246 Outlook ka gain hai.']],
'4-2':[
['Naive Bayes is called "naive" because it assumes:',['Attributes are independent given the class','The data has no classes','All probabilities are equal','There is no prior'],'Independence assumption.'],
['Bayes’ theorem: P(H|X) equals:',['P(X|H)·P(H) / P(X)','P(H)·P(X)','P(X) / P(H)','P(X|H) + P(H)'],'Yahi formula.']],
'4-3':[
['k-means updates each cluster centre as the:',['Mean of the points in the cluster','Median of all data','Largest point','A random point'],'Mean.'],
['Agglomerative hierarchical clustering works:',['Bottom-up, merging clusters','Top-down, splitting clusters','Without any distance measure','Only with labelled data'],'Merge = agglomerative; split = divisive.']],
'5-1':[
['Predicting which telecom customers may leave is called:',['Churn prediction','Market basket analysis','Interlacing','Bootstrapping'],'Churn.'],
['A major social concern about data mining is:',['Privacy','Faster computers','Lower prices','Better graphics'],'Privacy.']]
};
