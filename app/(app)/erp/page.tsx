"use client";

import { useState } from "react";
import { BookOpenText, ListOrdered, Plus } from "lucide-react";

import { Page } from "@/components/shell/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  chartOfAccounts,
  formatMNT,
  journalEntries,
  type Account,
  type JournalEntry,
} from "@/lib/mock-data";

// Today's date as a local YYYY-MM-DD string (computed once via useState initializer).
function todayISO(): string {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
}

// JE-2026-042 style: next sequence number after the current list.
function nextEntryId(list: JournalEntry[]): string {
  const max = list.reduce((m, e) => {
    const n = Number(e.id.split("-")[2]);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `JE-2026-${String(max + 1).padStart(3, "0")}`;
}

const categoryBadgeClass: Record<Account["category"], string> = {
  Хөрөнгө: "border-success/30 bg-success/10 text-success",
  "Өр төлбөр": "border-destructive/25 bg-destructive/10 text-destructive",
  Өмч: "border-primary/25 bg-primary/10 text-primary",
  Орлого: "border-accent/40 bg-accent/15 text-accent-dark",
  Зардал: "border-border bg-secondary text-secondary-foreground",
};

export default function ErpPage() {
  const [entries, setEntries] = useState<JournalEntry[]>(() => [
    ...journalEntries,
  ]);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);

  // Form state
  const [date, setDate] = useState<string>(() => todayISO());
  const [description, setDescription] = useState<string>("");
  const [debitAccount, setDebitAccount] = useState<string>("");
  const [creditAccount, setCreditAccount] = useState<string>("");
  const [amount, setAmount] = useState<string>("");

  const canSave =
    description.trim().length > 0 &&
    debitAccount !== "" &&
    creditAccount !== "" &&
    Number(amount) > 0;

  function resetForm() {
    setDate(todayISO());
    setDescription("");
    setDebitAccount("");
    setCreditAccount("");
    setAmount("");
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSave) return;
    const newEntry: JournalEntry = {
      id: nextEntryId(entries),
      date,
      description: description.trim(),
      debitAccount,
      creditAccount,
      amount: Number(amount),
    };
    setEntries((prev) => [newEntry, ...prev]);
    setDialogOpen(false);
    resetForm();
  }

  return (
    <Page
      title="My ERP"
      subtitle="Нягтлан бодох бүртгэлийн систем (демо)"
      actions={
        <Button className="btn-gold" onClick={() => setDialogOpen(true)}>
          <Plus />
          Шинэ гүйлгээ
        </Button>
      }
    >
      <div className="flex flex-col gap-6">
        {/* Journal entries */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpenText className="size-4 text-accent-dark" />
              Журналын бичилтүүд
            </CardTitle>
            <CardDescription>
              Нийт {entries.length} бичилт — хамгийн сүүлийнх эхэнд
            </CardDescription>
          </CardHeader>
          <div className="gold-divider mx-6" />
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Огноо</TableHead>
                  <TableHead>Баримт №</TableHead>
                  <TableHead>Гүйлгээний утга</TableHead>
                  <TableHead>Дебет данс</TableHead>
                  <TableHead>Кредит данс</TableHead>
                  <TableHead className="text-right">Дүн</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {entries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="text-muted-foreground">
                      {entry.date}
                    </TableCell>
                    <TableCell className="font-medium text-primary">
                      {entry.id}
                    </TableCell>
                    <TableCell>{entry.description}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {entry.debitAccount}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {entry.creditAccount}
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {formatMNT(entry.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Chart of accounts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListOrdered className="size-4 text-accent-dark" />
              Дансны жагсаалт
            </CardTitle>
            <CardDescription>
              Нийт {chartOfAccounts.length} данс
            </CardDescription>
          </CardHeader>
          <div className="gold-divider mx-6" />
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Код</TableHead>
                  <TableHead>Дансны нэр</TableHead>
                  <TableHead>Ангилал</TableHead>
                  <TableHead className="text-right">Үлдэгдэл</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chartOfAccounts.map((account) => (
                  <TableRow key={account.code}>
                    <TableCell className="font-medium text-primary">
                      {account.code}
                    </TableCell>
                    <TableCell>{account.name}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={categoryBadgeClass[account.category]}
                      >
                        {account.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {formatMNT(account.balance)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* New journal entry modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Шинэ гүйлгээ</DialogTitle>
            <DialogDescription>
              Ерөнхий журналд шинэ бичилт нэмэх
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="je-date">Огноо</Label>
                <Input
                  id="je-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="je-amount">Дүн</Label>
                <Input
                  id="je-amount"
                  type="number"
                  min={0}
                  step={1}
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="je-description">Гүйлгээний утга</Label>
              <Input
                id="je-description"
                placeholder="Жишээ: Бараа борлуулсан орлого"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label>Дебет данс</Label>
              <Select value={debitAccount} onValueChange={setDebitAccount}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Данс сонгох" />
                </SelectTrigger>
                <SelectContent>
                  {chartOfAccounts.map((account) => (
                    <SelectItem
                      key={account.code}
                      value={`${account.code} ${account.name}`}
                    >
                      {account.code} {account.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Кредит данс</Label>
              <Select value={creditAccount} onValueChange={setCreditAccount}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Данс сонгох" />
                </SelectTrigger>
                <SelectContent>
                  {chartOfAccounts.map((account) => (
                    <SelectItem
                      key={account.code}
                      value={`${account.code} ${account.name}`}
                    >
                      {account.code} {account.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <DialogFooter className="mt-2">
              <Button
                type="submit"
                disabled={!canSave}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Хадгалах
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </Page>
  );
}
