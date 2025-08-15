import { faker } from "@faker-js/faker"

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  company: string
  jobTitle: string
  phone: string
  address: string
  city: string
  country: string
  bio: string
  joinDate: Date
  isActive: boolean
  salary: number
  department: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  brand: string
  image: string
  inStock: boolean
  rating: number
  reviews: number
  createdAt: Date
}

// Cache for generated data to avoid regenerating on every call
let cachedUsers: User[] | null = null
let cachedProducts: Product[] | null = null

export function generateUsers(count = 50000): User[] {
  if (cachedUsers && cachedUsers.length >= count) {
    return cachedUsers.slice(0, count)
  }

  console.log(` Generating ${count} fake users...`)
  const users: User[] = []

  // Set seed for consistent data across renders
  faker.seed(12345)

  for (let i = 0; i < count; i++) {
    users.push({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      avatar: faker.image.avatar(),
      company: faker.company.name(),
      jobTitle: faker.person.jobTitle(),
      phone: faker.phone.number(),
      address: faker.location.streetAddress(),
      city: faker.location.city(),
      country: faker.location.country(),
      bio: faker.lorem.paragraph(),
      joinDate: faker.date.past({ years: 5 }),
      isActive: faker.datatype.boolean(),
      salary: faker.number.int({ min: 30000, max: 200000 }),
      department: faker.helpers.arrayElement(["Engineering", "Marketing", "Sales", "HR", "Finance", "Operations"]),
    })
  }

  cachedUsers = users
  console.log(` Generated ${count} users successfully`)
  return users
}

export function generateProducts(count = 50000): Product[] {
  if (cachedProducts && cachedProducts.length >= count) {
    return cachedProducts.slice(0, count)
  }

  console.log(` Generating ${count} fake products...`)
  const products: Product[] = []

  // Set seed for consistent data across renders
  faker.seed(54321)

  for (let i = 0; i < count; i++) {
    products.push({
      id: faker.string.uuid(),
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: Number.parseFloat(faker.commerce.price()),
      category: faker.commerce.department(),
      brand: faker.company.name(),
      image: faker.image.url({ width: 300, height: 300 }),
      inStock: faker.datatype.boolean(),
      rating: faker.number.float({ min: 1, max: 5, fractionDigits: 1 }),
      reviews: faker.number.int({ min: 0, max: 1000 }),
      createdAt: faker.date.past({ years: 2 }),
    })
  }

  cachedProducts = products
  console.log(` Generated ${count} products successfully`)
  return products
}

// Utility function to simulate API delay
export function simulateApiDelay(ms = 100): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Function to get paginated data (for infinite scroll example)
export function getPaginatedUsers(page: number, pageSize = 20): User[] {
  const allUsers = generateUsers()
  const startIndex = page * pageSize
  const endIndex = startIndex + pageSize
  return allUsers.slice(startIndex, endIndex)
}

export function getPaginatedProducts(page: number, pageSize = 20): Product[] {
  const allProducts = generateProducts()
  const startIndex = page * pageSize
  const endIndex = startIndex + pageSize
  return allProducts.slice(startIndex, endIndex)
}
