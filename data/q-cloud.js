(window.QUIZ=window.QUIZ||{}).cloud={
'1-1':[
['Which is NOT one of NIST’s five essential characteristics of cloud computing?',['Fixed annual hardware purchase','On-demand self-service','Rapid elasticity','Measured service'],'Cloud me hardware khareedna nahi padta; pay-per-use.'],
['"Pay only for what you use" refers to which characteristic?',['Measured service','Resource pooling','Broad network access','Rapid elasticity'],'Measured service = jitna use, utna bill.']],
'1-2':[
['Amazon launched EC2 in which year?',['2006','1999','2010','2015'],'AWS S3 aur EC2: 2006.'],
['Which technology lets one physical server run many isolated machines and made cloud possible?',['Virtualization','Spreadsheets','Email','Compilers'],'Virtualization cloud ki neev hai.']],
'1-3':[
['Moving an application to the cloud without changing it is called:',['Rehost (lift and shift)','Refactor','Retire','Repurchase'],'Jaisa hai waisa utha ke rakh do.'],
['Cloud changes IT spending from:',['CapEx to OpEx','OpEx to CapEx','Salary to rent','Tax to loans'],'Ek saath khareedna (CapEx) se mahine ka bill (OpEx).']],
'1-4':[
['In IoT systems, the cloud mainly provides:',['Storage and analysis of device data','The physical sensors','Electricity to the devices','Device batteries'],'Devices data bhejte hain, cloud store aur analyse karta hai.'],
['A CDN helps cloud services by:',['Delivering content from servers near the user','Encrypting hard disks','Writing code','Replacing the internet'],'Paas wale server se content: fast.']],
'2-1':[
['Google App Engine is an example of:',['PaaS','IaaS','SaaS','On-premise software'],'Sirf code likho: PaaS.'],
['Gmail is an example of:',['SaaS','PaaS','IaaS','A private cloud'],'Ready software browser me: SaaS.'],
['A cloud shared by several hospitals with common needs is a:',['Community cloud','Public cloud','Private cloud','Hybrid cloud'],'Common needs wale organisations milkar.']],
'2-2':[
['In the NIST reference model, who independently checks security and performance?',['Cloud auditor','Cloud broker','Cloud carrier','Cloud consumer'],'Auditor = check karne wala.'],
['The NIST actor that provides network connectivity is the:',['Cloud carrier','Cloud auditor','Cloud broker','Cloud provider'],'Carrier = network (ISP, telecom).']],
'2-3':[
['In a fat-tree data-centre network, the top layer of switches is the:',['Core layer','Top-of-rack layer','Server layer','Hypervisor layer'],'Core → aggregation → top-of-rack → servers.'],
['Which is an example of cloud object storage?',['Amazon S3','MS Paint','Notepad','BIOS'],'S3 = Simple Storage Service.']],
'2-4':[
['In MapReduce word count, the Map phase outputs:',['(word, 1) pairs','Final total counts','Sorted files only','HTML pages'],'Map: har word ke liye (word, 1). Reduce jodta hai.'],
['In HDFS, which node stores the metadata?',['NameNode','DataNode','NodeManager','Edge node'],'NameNode = metadata; DataNodes = asli blocks.'],
['The default replication factor in HDFS is:',['3','1','2','5'],'Har block ki 3 copies.']],
'3-1':[
['The software that creates and manages virtual machines is the:',['Hypervisor','Compiler','Browser','Firewall'],'Hypervisor ya VMM.'],
['Which is a benefit of virtualization?',['Better hardware utilisation','More physical servers needed','No isolation between users','Slower provisioning'],'Ek machine pe kai VMs: hardware ka poora use.']],
'3-2':[
['Docker containers are an example of virtualization at which level?',['Operating system level','Instruction set level','Library level','Hardware level'],'Ek kernel, kai containers: OS level.'],
['The Java Virtual Machine is an example of:',['Application-level virtualization','ISA-level virtualization','Network virtualization','Storage virtualization'],'JVM = application level.']],
'3-3':[
['VirtualBox installed on Windows is a:',['Type 2 (hosted) hypervisor','Type 1 (bare-metal) hypervisor','Container engine','Operating system'],'Pehle OS, phir hypervisor = Type 2.'],
['In para-virtualization, the guest OS is:',['Modified to talk to the hypervisor','Unchanged and unaware','Removed completely','Run without a hypervisor'],'Para = guest OS thoda badla (Xen).']],
'3-4':[
['Hosting user desktops centrally on servers is called:',['Desktop virtualization (VDI)','Server virtualization','Storage virtualization','ISA emulation'],'VDI.'],
['Moving a running VM from one host to another without stopping it is:',['Live migration','Cold boot','Defragmentation','Formatting'],'Live migration, jaise VMware vMotion.']],
'4-1':[
['The CIA triad stands for:',['Confidentiality, integrity, availability','Cloud, internet, access','Control, inspection, audit','Cost, investment, assets'],'Security ke 3 bunyaadi gun.'],
['Verifying who a user is, is called:',['Authentication','Authorization','Auditing','Availability'],'Authentication = kaun ho; authorization = kya kar sakte ho.']],
'4-2':[
['Under the shared responsibility model, who protects the customer’s data and passwords?',['The customer','Only the cloud provider','The internet carrier','Nobody'],'Provider = cloud ki security; customer = cloud me apna data.'],
['Which Indian law deals with digital personal data protection?',['DPDP Act, 2023','Companies Act, 2013','LLP Act, 2008','Partnership Act, 1932'],'Digital Personal Data Protection Act 2023.']],
'4-3':[
['RTO in disaster recovery means:',['Maximum acceptable downtime','Maximum acceptable data loss','Number of backups','Rate of data transfer'],'RTO = kitni der me wapas; RPO = kitna data loss chalega.'],
['Keeping critical business functions running during a disaster is:',['Business continuity','Load balancing','Virtualization','Franchising'],'BC = business chalta rahe.']],
'4-4':[
['An SLA promises 99.9% uptime. About how much downtime is allowed per year?',['8.76 hours','1 minute','3 days','36 days'],'0.1% of 8,760 hours = 8.76 hours.'],
['If the provider breaks the SLA, the customer usually gets:',['Service credits or penalties paid','Free hardware','Ownership of the provider','Nothing at all'],'SLA me penalty ya service credit likha hota hai.']],
'5-1':[
['Which AWS service provides virtual servers?',['EC2','S3','IAM','CloudFront'],'EC2 = Elastic Compute Cloud.'],
['AWS Lambda is used for:',['Serverless functions','Object storage','Domain registration','Email marketing'],'Bina server ke code chalana.']],
'5-2':[
['Automatic scaling where developers only upload code is a key feature of:',['Google App Engine','A physical server','A Type 2 hypervisor','A dot matrix printer'],'GAE PaaS hai, khud scale karta hai.'],
['Microsoft Azure provides:',['Both IaaS and PaaS services','Only email','Only hardware sales','Only games'],'Azure VMs (IaaS) + App Service (PaaS).']],
'5-3':[
['Aneka is built on which platform?',['.NET','PHP','COBOL','Fortran'],'Aneka .NET-based hai (Manjrasoft).'],
['Which is NOT an Aneka programming model?',['Spreadsheet model','Task model','Thread model','MapReduce model'],'Aneka ke 3: Task, Thread, MapReduce.']],
'5-4':[
['Salesforce is a well-known example of cloud-based:',['CRM (SaaS)','Hypervisor','Programming language','Printer'],'Salesforce = SaaS CRM.'],
['Why is the cloud useful for protein structure prediction?',['It gives huge computing power on demand','It removes the need for data','It works only offline','It needs no software'],'Lakhon calculations: hazaron machines kiraye pe, kaam khatam to wapas.']]
};
