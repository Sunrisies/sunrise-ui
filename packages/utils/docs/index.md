---
title: API 参考
description: 完整的 API 文档
---

# API 参考

欢迎使用 API 文档。此参考包含所有导出成员的详细信息。

## Global

- [日期计算 - 加减日期](adddays)
- [工作日计算](addworkdays)
- [统一接口响应结构](apiresponse)
- [数组平均值](average)
- [Base64 解码](base64decode)
- [Base64 编码](base64encode)
- [本地缓存记录](cache)
- [批量写入缓存条目](cacheentry)
- [可缓存的值的类型](cachevalue)
- [数组分块](chunk)
- [清空本地存储](clearstorage)
- [数组去空](compact)
- [日期比较](comparedates)
- [本地存储配置](config)
- [创建文件并下载](createanddownloadfile)
- [日期计算配置选项](datecalculationoptions)
- [日期比较结果类型](datecomparison)
- [日期格式化配置](dateformatoptions)
- [日期范围生成](daterange)
- [日期范围配置](daterangeoptions)
- [日期计算单位类型](dateunit)
- [数组差集](difference)
- [数组差异（深度）](differenceby)
- [数组查找增强](find)
- [查找元素索引增强](findindex)
- [数组扁平化](flatten)
- [文件大小格式化选项](formatbytesoptions)
- [货币格式化配置选项](formatcurrencyoptions)
- [日期格式化增强](formatdate)
- [格式化文件大小](formatfilesize)
- [格式化使用的内存大小](formatmemorysize)
- [数字格式化配置选项](formatnumberoptions)
- [百分比格式化配置选项](formatpercentoptions)
- [生成密码哈希（使用PBKDF2）](generatepasswordhash)
- [生成随机字符串](generaterandomstring)
- [生成UUID v4](generateuuid)
- [获取所有存储键](getallstoragekeys)
- [获取日期组件](getdatecomponents)
- [获取文件扩展名](getfileextension)
- [获取文件名（不包含扩展名）](getfilename)
- [检查是否为有效的密码强度](getpasswordstrength)
- [获取本地存储项](getstorageitem)
- [获取存储大小（字节）](getstoragesize)
- [数组分组](groupby)
- [数组插入](insert)
- [数组交集](intersection)
- [数组交集（深度）](intersectionby)
- [检查文件类型是否在允许的类型列表中](isallowedfiletype)
- [检查字符串是否为空或仅包含空白字符](isempty)
- [检查文件大小是否超过限制](isfilesizeexceeded)
- [检查值是否为空值（null、undefined、空字符串、空数组、空对象）](isnil)
- [日期有效性检查](isvaliddate)
- [检查是否为有效的电子邮件地址](isvalidemail)
- [检查是否为有效的身份证号码（中国大陆）](isvalididcard)
- [检查是否为有效的IP地址](isvalidip)
- [检查是否为有效的手机号码（中国大陆）](isvalidphone)
- [检查是否为有效的URL](isvalidurl)
- [数组分隔](join)
- [数组最大值](max)
- [数组最小值](min)
- [数组移动](move)
- [数组补全](pad)
- [日期解析增强](parsedateenhanced)
- [日期解析增强配置](parseoptions)
- [数组分区](partition)
- [数组范围](range)
- [读取文件为DataURL](readfileasdataurl)
- [读取文件为文本](readfileastext)
- [数组删除](remove)
- [删除本地存储项](removestorageitem)
- [数组重复](repeat)
- [数组替换](replace)
- [HTTP 请求配置](requestconfig)
- [运行环境类型枚举](runtimeenvironment)
- [数组抽样](sample)
- [设置本地存储项](setstorageitem)
- [数组洗牌](shuffle)
- [计算字符串的哈希值（简单实现）](simplehash)
- [数组切片](slice)
- [数组排序增强](sortby)
- [存储管理类，提供面向对象的存储操作方式](storagemanager)
- [本地存储类型枚举](storagetype)
- [数组求和](sum)
- [瓦片缓存配置接口](tilecacheconfig)
- [瓦片缓存统计信息](tilecachestats)
- [瓦片坐标](tileid)
- [时区配置](timezoneoptions)
- [时区处理](totimezone)
- [数组转置](transpose)
- [日期截断](truncatedate)
- [数组并集](union)
- [数组并集（深度）](unionby)
- [数组去重](unique)
- [数组去重（深度）](uniqueby)
- [本地存储工具类，基于 IndexedDB 实现](uselocalstore)
- [工作日计算配置](workdayoptions)
- [简单的XOR解密](xordecrypt)
- [简单的XOR加密](xorencrypt)
- [数组拉链](zip)

## browser/URLSearchParamsUtils

- [将请求参数对象转换为 URL 查询字符串](urlsearchparamsutils)

## browser/dom

- [获取指定元素ID的内容区域](getcontentdimensions)

## browser/downloadFile

- [下载文件](downloadfile)

## browser/downloadLocalFile

- [下载本地文件](downloadlocalfile)

## browser/http

- [可配置的 HTTP 客户端实例](http)

## browser/preloadAndCacheImage

- [预加载并缓存图片资源](preloadandcacheimage)

## browser/preloadAndCacheImages

- [预加载并缓存一组图片资源](preloadandcacheimages)

## common/TimeFormatter

- [日期时间格式化](timeformatter)

## common/TimeUpdater

- [时间更新管理](timeupdater)

## common/activity

- [活动监控器控制接口](activitymonitorcontroller)
- [活动监控器配置选项接口](activitymonitoroptions)
- [活动监控器状态接口](activitymonitorstate)
- [活动监控器](createactivitymonitor)

## common/conversionTime

- [转换时间戳](conversiontime)

## common/convertTime

- [转换时长](converttime)

## common/date

- [相对时间描述工具](getrelativetime)
- [相对时间描述工具](relativetimeoptions)

## common/env

- [检测当前运行环境](detectenvironment)
- [确保代码在特定环境中运行](ensureenvironment)
- [检查是否在浏览器环境中运行](isbrowser)
- [检查是否在 Node.js 环境中运行](isnode)

## common/format

- [文件大小格式化工具](formatbytes)
- [错误信息本地化配置](formaterrormessages)

## common/formatChineseDateTime

- [格式化中文日期时间](formatchinesedatetime)

## common/number

- [数值范围限制](clamp)
- [格式化货币](formatcurrency)
- [格式化数字](formatnumber)
- [格式化百分比](formatpercent)
- [数值精度处理](roundto)

## common/object

- [深度克隆对象](deepclone)
- [深度比较对象](deepequal)
- [对象差异比较](getobjectdiff)
- [路径读取](getpath)
- [深度合并对象](mergedeep)
- [排除对象属性](omit)
- [选取对象属性](pick)
- [路径写入](setpath)

## common/string

- [小驼峰命名转换](camelcase)
- [首字母大写](capitalize)
- [HTML 转义](escapehtml)
- [生成随机字符串](genrandstr)
- [生成随机字符串的返回类型](genrandstrresult)
- [短横线命名转换](kebabcase)
- [邮箱脱敏](maskemail)
- [手机号脱敏](maskphone)
- [下划线命名转换](snakecase)
- [截断字符串](truncate)

## common/time

- [定时器控制](timer)
- [时间更新数据类型](uptimetype)

## map/CoordinateTransform

- [坐标系转换](coordinatetransform)

## map/calculatenewpoints

- [计算四向坐标点](calculatenewpoints)

## map/distance

- [计算经纬度距离](distancelnglat)

## map/getCenterLonLat

- [计算两个经纬度之间的中心经纬度](getcenterlonlat)

## map/out_of_china

- [判断坐标是否在中国境外](outofchina)

## map/types

- [地理坐标点类型](point)

## map/useTileCache

- [瓦片缓存工具类，用于缓存地图瓦片资源](usetilecache)
