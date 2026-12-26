/**
 * The project's money: what buyers paid, minus what has been sent to the project
 * owner. The owner asks for a withdrawal; the site manager sends the Mobile Money
 * by hand, then validates, and only then does the balance go down.
 */

export const MIN_WITHDRAWAL = 3_000;
export const OPERATORS = ["Orange Money", "MTN Mobile Money"];

export type Role = "manager" | "owner";

export type Withdrawal = {
  id: string;
  amount: number;
  operator: string;
  /** E.164 number that receives the money. */
  phone: string;
  /** Name shown on that Mobile Money account, to check before sending. */
  holder: string;
  status: "pending" | "paid" | "rejected" | "cancelled";
  createdAt: string;
  requestedBy: string;
  processedAt?: string;
  processedBy?: string;
  /** Transaction reference, or why it was refused. */
  note?: string;
};

export type Wallet = {
  earned: number;
  withdrawn: number;
  pending: number;
  /** Goes down when a withdrawal is validated. */
  balance: number;
  /** Balance minus the request waiting for validation. */
  available: number;
};

export function walletOf(earned: number, withdrawals: Pick<Withdrawal, "amount" | "status">[]): Wallet {
  const sum = (status: Withdrawal["status"]) =>
    withdrawals.filter((w) => w.status === status).reduce((total, w) => total + w.amount, 0);
  const withdrawn = sum("paid");
  const pending = sum("pending");
  return { earned, withdrawn, pending, balance: earned - withdrawn, available: Math.max(0, earned - withdrawn - pending) };
}
