# Promise 详解

1、promise执行机制
new Promise(executor).then(func1, func2).catch(func3).finally(func4)
执行器函数executor在同步执行栈中执行
回调函数func1,func2,func3,func4都放在微队列中执行

func1为resolve回调, func2为reject回调
如果func1或func2返回一个新的promise,那么链式调用的下一步触发then还是catch由这个新的promise决定, func3、func4同理

2、什么是promise
只要存在then函数且满足规范的对象就是一个promise

3、如何判断是否是promise


