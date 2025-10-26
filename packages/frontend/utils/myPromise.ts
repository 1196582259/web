
type ResolveFn = (value: unknown) => void
type RejectFn = (reason: unknown) => void
type ExecutorFn = (resolve: ResolveFn, reject: RejectFn) => void
var a = 1;
export class MyPromise {

    static PENDING = 'pending'
    static FULFILLED = 'fulfilled'
    static REJECTED = 'rejected'
    private state: typeof MyPromise.PENDING | typeof MyPromise.FULFILLED | typeof MyPromise.REJECTED = MyPromise.PENDING;
    private value: unknown = undefined;
    private reason: unknown = undefined;
    id: number = a;


    #handlers: { onFulfilled: ResolveFn, onRejected: RejectFn, resolve: ResolveFn, reject: RejectFn }[] = [];

    private resolveQueue: ResolveFn[] = [];
    private rejectQueue: RejectFn[] = [];
    constructor(executor: ExecutorFn) {
        const resolve = (value: unknown) => {

            this.#changeState(MyPromise.FULFILLED, value)
            this.state = MyPromise.FULFILLED
            this.value = value
            this.resolveQueue.forEach(fn => fn(value))
        }
        const reject = (reason: unknown) => {
            this.#changeState(MyPromise.REJECTED, reason)
        }
        this.id = a++


        executor(resolve, reject)
    }



    #changeState(state: typeof MyPromise.PENDING | typeof MyPromise.FULFILLED | typeof MyPromise.REJECTED, result: unknown) {
        if (this.state !== MyPromise.PENDING) {
            return
        }

        this.state = state
        if (state === MyPromise.FULFILLED) {
            this.value = result
        } else if (state === MyPromise.REJECTED) {
            this.reason = result
        }
        this.#run()
    }

    #isPromise(value: any): value is MyPromise {
        if(value && (typeof value === 'object' || typeof value === 'function') && typeof value.then === 'function') {
            return true
        }
        return false
    }

    #runMicrotask(callback: () => void) {
        if (typeof queueMicrotask === 'function') {
            queueMicrotask(callback)
            return
        } else if(typeof (globalThis as any).process === 'object' && typeof (globalThis as any).process.nextTick === 'function') {
            (globalThis as any).process.nextTick(callback)
            return
        } else {
            setTimeout(callback, 0)
        }
    }

    #runOnlyOnce(callback: ResolveFn | RejectFn, resolve: ResolveFn, reject: RejectFn) {
        try {
            const x = callback(this.value)
            if (this.#isPromise(x)) {
                x.then(resolve, reject)
                return
            }
            resolve(x)
        }  catch (error) {
            reject(error)
        }
 
    }

    #run() {
        if (this.state === MyPromise.PENDING) {
            return
        }
        if (this.state === MyPromise.FULFILLED) {
            while (this.#handlers.length) {
                const { onFulfilled, resolve, reject } = this.#handlers.shift()!
                this.#runMicrotask(() => {
                    this.#runOnlyOnce(onFulfilled, resolve, reject)
                })
            }
        }
    }

    then(onFulfilled?: ResolveFn, onRejected?: RejectFn) {
        onFulfilled = typeof onFulfilled === 'function' ? onFulfilled : (value) => value
        onRejected = typeof onRejected === 'function' ? onRejected : (reason) => { throw reason }
        return new MyPromise((resolve, reject) => {
            this.#handlers.push({ onFulfilled: onFulfilled, onRejected: onRejected, resolve, reject })
            this.#run()
        })
    }

    catch(onRejected: RejectFn) {
        return this.then(undefined, onRejected)
    }
}



