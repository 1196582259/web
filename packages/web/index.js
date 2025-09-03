console.log('12321')

class StateMachine {
  /**
   * 创建一个有限状态机
   * @param {Object} options 配置选项
   * @param {string} options.initial 初始状态
   * @param {Object} options.states 状态定义
   * @param {Object} options.transitions 转换规则
   */
  constructor(options) {
    // 初始化状态
    this.state = options.initial;
    
    // 存储状态定义（包含进入和离开的回调）
    this.states = options.states || {};
    
    // 存储转换规则
    this.transitions = options.transitions || {};
    
    // 确保初始状态有效
    if (!this.states[this.state]) {
      throw new Error(`初始状态 "${this.state}" 未在状态定义中找到`);
    }
    
    // 触发初始状态的进入回调
    if (this.states[this.state].onEnter) {
      this.states[this.state].onEnter.call(this);
    }
  }
  
  /**
   * 获取当前状态
   * @returns {string} 当前状态名称
   */
  getCurrentState() {
    return this.state;
  }
  
  /**
   * 触发一个事件，尝试进行状态转换
   * @param {string} event 事件名称
   * @param {...any} args 传递给回调函数的参数
   * @returns {boolean} 转换是否成功
   */
  trigger(event, ...args) {
    const currentState = this.state;
    
    // 检查是否有从当前状态出发的该事件转换
    if (!this.transitions[currentState] || !this.transitions[currentState][event]) {
      console.warn(`从状态 "${currentState}" 触发事件 "${event}" 没有定义转换规则`);
      return false;
    }
    
    const nextState = this.transitions[currentState][event];
    
    // 检查目标状态是否存在
    if (!this.states[nextState]) {
      console.warn(`目标状态 "${nextState}" 未在状态定义中找到`);
      return false;
    }
    
    // 执行当前状态的离开回调
    if (this.states[currentState].onExit) {
      this.states[currentState].onExit.call(this, nextState, ...args);
    }
    
    // 执行转换前的回调
    if (this.transitions[currentState].onBeforeTransition) {
      this.transitions[currentState].onBeforeTransition.call(this, currentState, nextState, ...args);
    }
    
    // 更新状态
    this.state = nextState;
    
    // 执行转换后的回调
    if (this.transitions[currentState].onAfterTransition) {
      this.transitions[currentState].onAfterTransition.call(this, currentState, nextState, ...args);
    }
    
    // 执行新状态的进入回调
    if (this.states[nextState].onEnter) {
      this.states[nextState].onEnter.call(this, currentState, ...args);
    }
    
    return true;
  }
  
  /**
   * 检查是否可以从当前状态触发指定事件
   * @param {string} event 事件名称
   * @returns {boolean} 是否可以触发
   */
  canTrigger(event) {
    return this.transitions[this.state] && this.transitions[this.state][event] !== undefined;
  }
  
  /**
   * 获取当前状态可以触发的所有事件
   * @returns {string[]} 事件名称数组
   */
  getAvailableEvents() {
    return this.transitions[this.state] ? Object.keys(this.transitions[this.state]) : [];
  }
}

// 示例用法
function exampleUsage() {
  // 创建一个门的状态机
  const doorFSM = new StateMachine({
    initial: 'closed',
    states: {
      closed: {
        onEnter: function() {
          console.log('门已关闭');
        },
        onExit: function(nextState) {
          console.log(`门从关闭状态切换到${nextState}状态`);
        }
      },
      open: {
        onEnter: function(prevState) {
          console.log('门已打开');
        },
        onExit: function() {
          console.log('门即将关闭');
        }
      },
      locked: {
        onEnter: function() {
          console.log('门锁上了');
        },
        onExit: function() {
          console.log('门解锁了');
        }
      }
    },
    transitions: {
      closed: {
        open: 'open',
        lock: 'locked',
        onBeforeTransition: function(from, to) {
          console.log(`正在从${from}状态转换到${to}状态`);
        }
      },
      open: {
        close: 'closed'
      },
      locked: {
        unlock: 'closed'
      }
    }
  });
  
console.log(1231)
  console.log('当前状态:', doorFSM.getCurrentState()); // closed
  
  // 尝试打开门
  doorFSM.trigger('open'); // 门从关闭状态切换到open状态 → 正在从closed状态转换到open状态 → 门已打开
  console.log('当前状态:', doorFSM.getCurrentState()); // open
  
  // 尝试锁门（当前状态是open，不能直接锁门）
  doorFSM.trigger('lock'); // 警告：从状态 "open" 触发事件 "lock" 没有定义转换规则
  
  // 关门
  doorFSM.trigger('close'); // 门即将关闭 → 正在从open状态转换到closed状态 → 门从关闭状态切换到closed状态 → 门已关闭
  console.log('当前状态:', doorFSM.getCurrentState()); // closed
  
  // 锁门
  doorFSM.trigger('lock'); // 门从关闭状态切换到locked状态 → 正在从closed状态转换到locked状态 → 门锁上了
  console.log('当前状态:', doorFSM.getCurrentState()); // locked
  
  // 开门（当前状态是locked，不能直接开门）
  doorFSM.trigger('open'); // 警告：从状态 "locked" 触发事件 "open" 没有定义转换规则
  
  // 解锁
  doorFSM.trigger('unlock'); // 门解锁了 → 门已关闭
  console.log('当前状态:', doorFSM.getCurrentState()); // closed
}

// 运行示例
exampleUsage();
console.log(1231)


// export default a = {
//   name: '123'
// }
