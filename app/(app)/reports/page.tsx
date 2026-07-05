"use client";

import { CheckCircle2, FileSpreadsheet, TrendingUp } from "lucide-react";

import { Page } from "@/components/shell/page";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatMNT, incomeStatement, trialBalance } from "@/lib/mock-data";

function amountOrDash(value: number): string {
  return value === 0 ? "—" : formatMNT(value);
}

export default function ReportsPage() {
  const totalDebit: number = trialBalance.reduce(
    (sum, row) => sum + row.debit,
    0
  );
  const totalCredit: number = trialBalance.reduce(
    (sum, row) => sum + row.credit,
    0
  );

  const totalRevenue: number = incomeStatement.revenue.reduce(
    (sum, row) => sum + row.amount,
    0
  );
  const totalExpenses: number = incomeStatement.expenses.reduce(
    (sum, row) => sum + row.amount,
    0
  );
  const netProfit: number = totalRevenue - totalExpenses;

  return (
    <Page title="My Reports" subtitle="Санхүүгийн тайлангууд (демо дата)">
      <Tabs defaultValue="trial-balance" className="gap-6">
        <TabsList>
          <TabsTrigger value="trial-balance">
            <FileSpreadsheet />
            Гүйлгээ баланс
          </TabsTrigger>
          <TabsTrigger value="income-statement">
            <TrendingUp />
            Орлогын тайлан
          </TabsTrigger>
        </TabsList>

        {/* ── Trial balance ─────────────────────────────────────────── */}
        <TabsContent value="trial-balance">
          <Card className="overflow-hidden border-t-2 border-t-accent">
            <CardHeader>
              <CardTitle>Гүйлгээ баланс</CardTitle>
              <CardDescription>
                Тайлант үеийн дансдын дебет, кредит үлдэгдэл
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-24">Данс код</TableHead>
                    <TableHead>Дансны нэр</TableHead>
                    <TableHead className="text-right">Дебет</TableHead>
                    <TableHead className="text-right">Кредит</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trialBalance.map((row) => (
                    <TableRow key={row.code}>
                      <TableCell className="font-mono text-muted-foreground">
                        {row.code}
                      </TableCell>
                      <TableCell>{row.name}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {amountOrDash(row.debit)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {amountOrDash(row.credit)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={2} className="font-bold">
                      Нийт дүн
                    </TableCell>
                    <TableCell className="text-right font-bold tabular-nums">
                      {formatMNT(totalDebit)}
                    </TableCell>
                    <TableCell className="text-right font-bold tabular-nums">
                      {formatMNT(totalCredit)}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-success">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Тэнцсэн ✓
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Income statement ──────────────────────────────────────── */}
        <TabsContent value="income-statement">
          <Card className="overflow-hidden border-t-2 border-t-accent">
            <CardHeader>
              <CardTitle>Орлогын тайлан</CardTitle>
              <CardDescription>
                Орлого, зардал ба цэвэр ашгийн дүн
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Үзүүлэлт</TableHead>
                    <TableHead className="text-right">Дүн</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                    <TableCell
                      colSpan={2}
                      className="text-xs font-semibold tracking-wide text-secondary-foreground uppercase"
                    >
                      Орлого
                    </TableCell>
                  </TableRow>
                  {incomeStatement.revenue.map((row) => (
                    <TableRow key={`rev-${row.name}`}>
                      <TableCell className="pl-6">{row.name}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatMNT(row.amount)}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="border-b-2">
                    <TableCell className="font-semibold">
                      Нийт орлого
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">
                      {formatMNT(totalRevenue)}
                    </TableCell>
                  </TableRow>

                  <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                    <TableCell
                      colSpan={2}
                      className="text-xs font-semibold tracking-wide text-secondary-foreground uppercase"
                    >
                      Зардал
                    </TableCell>
                  </TableRow>
                  {incomeStatement.expenses.map((row) => (
                    <TableRow key={`exp-${row.name}`}>
                      <TableCell className="pl-6">{row.name}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatMNT(row.amount)}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="border-b-2">
                    <TableCell className="font-semibold">
                      Нийт зардал
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">
                      {formatMNT(totalExpenses)}
                    </TableCell>
                  </TableRow>

                  <TableRow className="bg-accent/15 hover:bg-accent/15">
                    <TableCell className="font-bold">Цэвэр ашиг</TableCell>
                    <TableCell className="text-right font-bold tabular-nums">
                      {formatMNT(netProfit)}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <p className="mt-3 text-xs text-muted-foreground">
                Тайлант үе: 2026 оны эхний хагас жил (демо)
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </Page>
  );
}
