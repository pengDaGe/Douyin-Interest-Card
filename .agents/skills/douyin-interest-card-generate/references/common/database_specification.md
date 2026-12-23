# 数据库规范

# 1\.数据库设计规范

以下所有规范会按照 【高危】 、【强制】、【建议】三个级别进行标注，遵守优先级从高到低。

## 1\.1 库名

1. 【强制】库的名称必须控制在32个字符以内。

2. 【强制】库的名称格式：业务系统名称\_子系统名，同一模块使用的表名尽量使用统一前缀。

3. 【强制】创建数据库时必须显式指定字符集，并且字符集只能是utf8mb4或者utf8。

4. 【建议】库名采用小写形式，数据库表名严格区分大小写。

## 1\.2 表结构

5. 【强制】表和列的名称必须控制在32个字符以内，表名只能使用字母、数字和下划线。

6. 【强制】表名要求模块名强相关，如师资系统采用”sz”作为前缀，渠道系统采用”qd”作为前缀等。

7. 【强制】创建表时必须显式指定字符集为utf8mb4。

8. 【强制】创建表时必须显式指定表存储引擎类型，如无特殊需求，一律为InnoDB。当需要使用除InnoDB/MyISAM/Memory以外的存储引擎时，必须通过严格审核才能在生产环境中使用。因为Innodb表支持事务、行锁、宕机恢复、MVCC等关系型数据库重要特性，为业界使用最多的MySuQL存储引擎。而这是其他大多数存储引擎不具备的，因此首推InnoDB。

9. 【强制】建表必须有comment，每一列也需要有comment。

10. 【强制】建表时关于主键：\(1\)强制要求主键为id，类型为int或bigint，且为`auto_increment` \(2\)标识表里每一行主体的字段不要设为主键，建议设为其他字段如`user_id`，`order_id`等，并建立unique key索引（可参考`cdb.teacher`表设计）。因为如果设为主键且主键值为随机插入，则会导致innodb内部page分裂和大量随机I/O，性能下降。

11. 【强制】所有表必须有行数据的创建时间字段`create_time`和最后更新时间字段`update_time`，便于查问题。

12. 【强制】表中所有字段必须都是`NOT NULL`属性（除了json、blob、text大字段），业务可以根据需要定义`DEFAULT`值。因为使用NULL值会存在每一行都会占用额外存储空间、数据迁移容易出错、聚合函数计算结果偏差等问题。

13. 【建议】建议对表里的`blob`、`text`等大字段，垂直拆分到其他表里，仅在需要读这些对象的时候才去select。

14. 【建议】反范式设计：把经常需要join查询的字段，在其他表里冗余一份。如`user_name`属性在`user_account`，`user_login_log`等表里冗余一份，减少join查询。

15. 【强制】中间表用于保留中间结果集，名称必须以`tmp_`开头。备份表用于备份或抓取源表快照，名称必须以`bak_`开头。中间表和备份表定期清理。

## 1\.3 列数据类型优化

16. 【强制】表中的自增主键（auto\_increment属性），强制使用`int/bigint unsigned`类型，推荐使用bigint类型。因为无符号`int`存储范围为`-2147483648~2147483647`（大约21亿左右），溢出后会导致报错。

17. 【强制】业务中选择性很少的状态`status`、类型`type`等字段推荐使用`tinyint`或者`smallint`类型节省存储空间。

18. 【建议】业务中IP地址字段推荐使用`int`类型，不推荐用`char(15)`。因为`int`只占4字节，可以用如下函数相互转换，而`char(15)`占用至少15字节。一旦表数据行数到了1亿，那么要多用1\.1G存储空间。
SQL：`select
``inet_aton('192.168.2.12'); select inet_ntoa(3232236044);` PHP: `ip2long(‘192.168.2.12’);
``long2ip(3530427185);`

19. 【建议】不推荐使用`enum`，`set`。 因为它们浪费空间，且枚举值写死了，变更不方便。推荐使用`tinyint`或`smallint`。

20. 【建议】不推荐使用`blob`，`text`等类型。它们都比较浪费硬盘和内存空间。在加载表数据时，会读取大字段到内存里从而浪费内存空间，影响系统性能。建议和PM、RD沟通，是否真的需要这么大字段。Innodb中当一行记录超过8098字节时，会将该记录中选取最长的一个字段将其768字节放在原始page里，该字段余下内容放在`overflow-page`里。不幸的是在`compact`行格式下，原始`page`和`overflow-page`都会加载。

21. 【建议】小数点精确度比较高的业务，比如财务，结算等，强制使用Decimal\(M,D\) 字段来存储，不要使用float,double数据量类型,float,double为非标准类型，超过精度，会在DB中保存的是近似值，会出现错误

22. 【建议】文本数据尽量用`varchar`存储。因为`varchar`是变长存储，比`char`更省空间。MySQL server层规定一行所有文本最多存65535字节，因此在utf8字符集下最多存21844个字符，超过会自动转换为`mediumtext`字段。而`text`在utf8字符集下最多存21844个字符，`mediumtext`最多存2\(24/3\)\(个字符，\`longtext\`最多存2\)32个字符。一般建议用`varchar`类型，字符数不要超过2700。

## 1\.4 索引设计

23. 【强制】InnoDB表必须主键为`id int/bigint
``unsigned NOT NULL AUTO_INCREMENT COMMENT '主键'`，且主键值禁止被更新。

24. 【建议】唯一键以“`uk_`”或“`uq_`”开头，普通索引以“`idx_`”开头，一律使用小写格式，以表名/字段的名称或缩写作为后缀。

25. 【强制】InnoDB和MyISAM存储引擎表，索引类型必须为`BTREE`；MEMORY表可以根据需要选择`HASH`或者`BTREE`类型索引。

26. 【强制】单个索引中每个索引记录的长度不能超过64KB。

27. 【建议】单个表上的索引个数不能超过7个。

28. 【建议】在建立索引时，多考虑建立联合索引，并把区分度最高的字段放在最前面。如列`userid`的区分度可由`select
``count(distinct userid)`计算出来。

29. 【建议】在多表join的SQL里，保证被驱动表的连接列上有索引，这样join执行效率最高。

30. 【建议】建表或加索引时，保证表里互相不存在冗余索引。对于MySQL来说，如果表里已经存在`key(a,b)`，则`key(a)`为冗余索引，需要删除。

31. 【强制】修改索引的时候先新增加、后删除索引 非常重要！！解释：如果先删除索引，可能在删除到增加索引的时间段里，有很多高频的SQL 因为没有原来索引可以走，会全表扫描。如果Table 很大，后果会很严重，轻则新建的索引加不上，重则数据库被这个table拖垮掉

### 1\.5 字符集

32. 【强制】数据库本身库、表、列所有字符集必须保持一致，为`utf8mb4`。

### 1\.6 程序层DAO设计建议

33. 【建议】前端程序报错里尽量能够提示MySQL或redis原生态的报错信息，便于排查错误。

34. 【建议】对于有连接池的前端程序，必须根据业务需要配置初始、最小、最大连接数，超时时间以及连接回收机制，否则会耗尽数据库连接资源，造成线上事故。

35. 【建议】对于log或history类型的表，随时间增长容易越来越大，因此上线前RD或者DBA必须建立表数据清理或归档方案。

36. 【建议】在应用程序设计阶段，RD必须考虑并规避数据库中主从延迟对于业务的影响。尽量避免从库短时延迟（20秒以内）对业务造成影响，建议强制一致性的读开启事务走主库，或更新后过一段时间再去读从库。

37. 【建议】多个并发业务逻辑访问同一块数据（innodb表）时，会在数据库端产生行锁甚至表锁导致并发下降，因此建议更新类SQL尽量基于主键去更新。

38. 【建议】业务逻辑之间加锁顺序尽量保持一致，否则会导致死锁。

39. 【建议】对于单表读写比大于10:1的数据行或单个列，可以将热点数据放在缓存里（如localcache或redis），加快访问速度，降低MySQL压力。

### 1\.7 一个规范的建表语句示例

一个较为规范的建表语句为:
\(mysql5\.7版本\)

```Plain Text
CREATE TABLE `TB_XX_USER` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint(11) NOT NULL DEFAULT '0' COMMENT '用户id',
  `username` varchar(45) NOT NULL DEFAULT '' COMMENT '真实姓名',
  `email` varchar(30) NOT NULL DEFAULT '' COMMENT '用户邮箱',
  `nickname` varchar(45) NOT NULL DEFAULT '' COMMENT '昵称',
  `birthday` datetime NOT NULL DEFAULT '1000-01-01 00:00:00'  COMMENT '生日',
  `sex` tinyint(4) NOT NULL DEFAULT '0' COMMENT '性别',
  `short_introduce` varchar(150) NOT NULL DEFAULT '' COMMENT '一句话介绍自己，最多50个汉字',
  `user_resume` varchar(300) NOT NULL DEFAULT '' COMMENT '用户提交的简历存放地址',
  `user_register_ip` int NOT NULL DEFAULT '0' COMMENT '用户注册时的源ip',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '记录创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '记录修改时间',
  `user_review_status` tinyint NOT NULL DEFAULT '0' COMMENT '用户资料审核状态，1为通过，2为审核中，3为未通过，4为还未提交审核',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_id` (`user_id`),
  KEY `idx_username`(`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='网站用户基本信息';
```



# 2 SQL编写

## 2\.1 DML语句

40. 【强制】insert语句指定具体字段名称，不要写成`insert into
``t1 values(…)`，道理同上。

41. 【建议】`insert into…values(XX),(XX),(XX)…`。这里XX的值不要超过5000个。值过多虽然上线很很快，但会引起主从同步延迟。

42. 【建议】SELECT语句不要使用`UNION`，推荐使用`UNION ALL`，并且`UNION`子句个数限制在5个以内。因为`union all`不需要去重，节省数据库资源，提高性能。

43. 【建议】in值列表限制在500以内。例如`select… where
``userid in(….500个以内…)`，这么做是为了减少底层扫描，减轻数据库压力从而加速查询。

44. 【建议】事务里批量更新数据需要控制数量，进行必要的sleep，做到少量多次。

45. 【强制】事务涉及的表必须全部是innodb表。否则一旦失败不会全部回滚，且易造成主从库同步终端。

46. 【强制】写入和事务发往主库，只读SQL发往从库。

47. 【强制】除静态表或小表（100行以内），DML语句必须有where条件，且使用索引查找。

48. 【强制】生产环境禁止使用`hint`，如`sql_no_cache`，`force index`，`ignore key`，`straight
``join`等。因为`hint`是用来强制SQL按照某个执行计划来执行，但随着数据量变化我们无法保证自己当初的预判是正确的，因此我们要相信MySQL优化器！

49. 【强制】where条件里等号左右字段类型必须一致，否则无法利用索引。

50. 【强制】生产数据库中强烈不推荐大表上发生全表扫描，但对于100行以下的静态表可以全表扫描。查询数据量不要超过表行数的25%，否则不会利用索引。

51. 【强制】WHERE 子句中禁止只使用全模糊的LIKE条件进行查找，必须有其他等值或范围查询条件，否则无法利用索引。where key like `%xx` 或者 key
like `%xx%` 都无法走索引

52. 【强制】 在代码中写分页查询逻辑时，若count为0应直接返回，避免执行后面的分页语句。

53. 【建议】索引列不要使用函数或表达式，否则无法利用索引。如`where length(name)='Admin'`或`where user_id+2=10023`。

54. 【建议】【推荐】in操作能避免则避免，若实在避免不了，需要仔细评估in后边的集合元素数量，控制在500个之内。

55. 【建议】利用延迟关联或者子查询优化超多分页场景。
说明:MySQL并不是跳过offset行，而是取offset\+N行，然后返回放弃前offset行，返回N行，那当offset特别大的时候，效率就非常的低下，要么控制返回的总页数，要么对超过特定阈值的页数进行SQL改写。
正例：先快速定位需要获取的id段，然后再关联：

56. 【建议】`SELECT|UPDATE|DELETE|REPLACE`要有WHERE子句，且WHERE子句的条件必须使用索引查找。

57. 【建议】减少使用or语句，可将or语句优化为union，然后在各个where条件上建立索引。如`where a=1 or b=2`优化为`where a=1… union
``…where b=2, key(a),key(b)`。

58. 【建议】分页查询，当limit起点较高时，可先用过滤条件进行过滤。如`select a,b,c from t1 limit 10000,20;`优化为: `select a,b,c from t1 where id>10000 limit 20;`。

## 2\.2 多表连接

59. ~~【强制】~~~~禁止跨db的join语句。因为这样可以减少模块间耦合，为数据库拆分奠定坚实基础。~~

60. 【强制】禁止在业务的更新类SQL语句中使用join，比如`update t1 join t2…`。

61. 【建议】不建议使用子查询，建议将子查询SQL拆开结合程序多次查询，或使用join来代替子查询。

62. 【建议】线上环境，多表join不要超过3个表。

63. 【建议】多表连接查询推荐使用别名，且SELECT列表中要用别名引用字段，数据库\.表格式，如`select a from
``db1.table1 alias1 where …`。

64. 【建议】在多表join中，尽量选取结果集较小的表作为驱动表，来join其他表。

## 2\.3 事务

65. 【建议】事务中`INSERT|UPDATE|DELETE|REPLACE`语句操作的行数控制在2000以内，以及WHERE子句中IN列表的传参个数控制在500以内。

66. 【建议】批量操作数据时，需要控制事务处理间隔时间，进行必要的sleep，一般建议值5\-10秒。

67. 【建议】对于有`auto_increment`属性字段的表的插入操作，并发需要控制在200以内。

68. 【强制】程序设计必须考虑“数据库事务隔离级别”带来的影响，包括脏读、不可重复读和幻读。线上建议事务隔离级别为`repeatable-read`。

69. 【建议】事务里包含SQL不超过5个。因为过长的事务会导致锁数据较久，MySQL内部缓存、连接消耗过多等雪崩问题。

70. 【建议】事务里更新语句尽量基于主键或`unique key`，如`update … where id=XX`; 否则会产生间隙锁，内部扩大锁定范围，导致系统性能下降，产生死锁。

71. 【建议】尽量把一些典型外部调用移出事务，如调用webservice，访问文件存储等，从而避免事务过长。

72. 【建议】对于MySQL主从延迟严格敏感的select语句，请开启事务强制访问主库。

## 2\.4 排序和分组

73. 【建议】减少使用`order by`，和业务沟通能不排序就不排序，或将排序放到程序端去做。`order by`、`group by`、`distinct`这些语句较为耗费CPU，数据库的CPU资源是极其宝贵的。

74. 【建议】`order by`、`group by`、`distinct`这些SQL尽量利用索引直接检索出排序好的数据。如`where a=1 order by`可以利用`key(a,b)`。

75. 【建议】包含了`order by`、`group by`、`distinct`这些查询的语句，where条件过滤出来的结果集请保持在1000行以内，否则SQL执行会很慢。

## 2\.5 线上禁止使用的SQL语句

76. 【高危】 禁用`update|delete
``t1 … where a=XX limit XX;` 这种带limit的更新语句。因为会导致主从不一致，导致数据错乱。建议加上`order by PK`。

77. 【高危】 禁止使用关联子查询，如`update t1 set … where name in(select name from user where…);`效率极其低下。

78. 【强制】禁用procedure、function、trigger、views、event、外键约束。因为他们消耗数据库资源，降低数据库实例可扩展性。推荐都在程序端实现。

79. 【强制】禁用`insert into
``…on duplicate key update…`在高并发环境下，会造成主从不一致。

80. 【强制】禁止联表更新语句，如`update t1,t2 where t1.id=t2.id…`。
