/**
 * AfriSave AI Constants & Types
 */

export enum SavingsPlan {
  FLEXIBLE = "flexible",
  LOCKED = "locked",
}

export interface UserBalance {
  eth: number;
  usdEquivalent: number;
  staked: number;
}

export interface EqubGroup {
  id: string;
  name: string;
  contribution: number;
  members: number;
  totalPool: number;
  nextPayout: string;
}

export const MOCK_USER_BALANCE: UserBalance = {
  eth: 1.25,
  usdEquivalent: 2850.50,
  staked: 0.5
};

export const MOCK_EQUB_GROUPS: EqubGroup[] = [
  { id: "1", name: "Family Savings", contribution: 50, members: 10, totalPool: 500, nextPayout: "May 1" },
  { id: "2", name: "Market Traders", contribution: 100, members: 20, totalPool: 2000, nextPayout: "May 15" },
];
