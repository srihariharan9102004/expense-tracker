import type { NewTransaction, Transaction } from './transaction'
import type { CategoryFilter } from './filters'

// ---- the trained model (the numbers saved in model.json) ----
export interface SavedClassifier {
  labels: string[]
  vocab: string[]
  W1: number[][]
  b1: number[]
  W2: number[][]
  b2: number[]
}

// the same numbers, with a Map so a word can be found quickly
export interface Classifier {
  labels: string[]
  index: Map<string, number>
  W1: number[][]
  b1: number[]
  W2: number[][]
  b2: number[]
}

export interface Prediction {
  label: string
  prob: number // 0 to 1
  probs: number[]
}

// ---- the assistant ----
// what the assistant may ask the app to do
export type AgentAction =
  | { type: 'add'; data: NewTransaction }
  | { type: 'delete'; id: string }
  | { type: 'filter'; value: CategoryFilter }

// the data the assistant needs to answer
export interface AgentContext {
  transactions: Transaction[]
  filters: CategoryFilter[]
}

export interface AgentRequest extends AgentContext {
  text: string
}

export interface AgentReply {
  reply: string
  action?: AgentAction
}

export interface AgentResult extends AgentReply {
  debug: string // for example "add_expense 99%"
}
