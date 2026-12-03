// Adapted from the Aevum starter kit (github.com/qday-io/aevum-starter-kit, MIT).
import { BaseError, ContractFunctionRevertedError, UserRejectedRequestError } from "viem";

const CONTRACT_ERRORS: Record<string, string> = {
  AlreadyPaid: "This share is already paid.",
  NotParticipant: "This wallet isn't on the tab. Connect the wallet the organizer added, or cover someone's share.",
  PastDeadline: "The tab's deadline has passed. Payments are closed; paid shares can be refunded.",
  NotOpen: "This tab is no longer collecting payments.",
  NotOrganizer: "Only the organizer can cancel this tab.",
  NotRefundable: "Refunds open only after the deadline passes, or if the organizer cancels.",
  NothingToRefund: "Nothing to refund for this share.",
  TabExists: "A tab with this id already exists. Try again.",
  BadDeadline: "Pick a deadline between 1 minute and 180 days from now.",
  BadParticipants: "Add between 1 and 50 participants, each with an amount.",
  DuplicateParticipant: "The same address is listed twice.",
  ZeroShare: "Every share must be more than zero.",
  ZeroAddress: "An address is missing.",
  TextTooLong: "The title (max 80 bytes) or a nickname (max 32 bytes) is too long.",
  TotalTooLarge: "The total is too large.",
};

/** Turns wallet / RPC / revert errors into one sentence a user can act on. */
export function explain(error: unknown): string {
  if (!(error instanceof Error)) return "Something went wrong. Try again.";
  // MetaMask won't add a network whose RPC URL another saved network already uses.
  const dup = /same RPC endpoint as existing network for chain \w+ \('([^']*)'\)/.exec(fullMessage(error));
  if (dup) return `Your wallet already has a network ("${dup[1]}") using the same RPC address. Edit or remove that network in your wallet, then try again.`;
  if (error instanceof BaseError) {
    if (error.walk((e) => e instanceof UserRejectedRequestError)) return "You cancelled the request in your wallet. Nothing was sent.";
    const revert = error.walk((e) => e instanceof ContractFunctionRevertedError);
    if (revert instanceof ContractFunctionRevertedError) {
      const name = revert.data?.errorName;
      if (name && CONTRACT_ERRORS[name]) return CONTRACT_ERRORS[name];
      const reason = revert.reason ?? "";
      if (/invalid signature/i.test(reason)) return "The signature doesn't match this share. Sign again.";
      if (/expired/i.test(reason)) return "Your signature expired before it was submitted. Nothing was charged. Sign again.";
      if (/exceeds balance|insufficient/i.test(reason)) return "Not enough tUSD8 in your wallet for this share.";
      if (/allowance/i.test(reason)) return "The approval is lower than the share. Approve again.";
      if (reason) return reason;
    }
    if (/insufficient funds/i.test(error.message)) return "Not enough tQDAY for gas. Use Gasless mode, or get tQDAY from the faucet.";
    return error.shortMessage;
  }
  return error.message;
}

/** Wallet errors often hide the real reason in `cause` or `data.cause`. */
function fullMessage(error: unknown, depth = 0): string {
  if (!error || typeof error !== "object" || depth > 5) return "";
  const e = error as { message?: unknown; details?: unknown; cause?: unknown; data?: { cause?: unknown; message?: unknown } };
  return [e.message, e.details, e.data?.message, fullMessage(e.cause, depth + 1), fullMessage(e.data?.cause, depth + 1)]
    .filter((m) => typeof m === "string" && m)
    .join(" | ");
}
