
type User = {
  name: string
  age: number
}

const user: User = {
  name: '123',
  age: 18
} as const

console.log(user.name)
console.log(user.age)

