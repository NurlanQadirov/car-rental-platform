"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import {
  LIMITS,
  checkMultiLangLength,
  checkRange,
  int,
  multiLang,
  requireAllLanguages,
  revalidateSite,
  type ActionState,
} from "@/lib/form";
import { stripTags } from "@/lib/sanitize";

const LIST_PATH = "/admin/faqs";

/** Sual/cavab saytda düz mətn kimi göstərilir — HTML saxlanılmır. */
function readForm(formData: FormData) {
  const question = multiLang(formData, "question");
  const answer = multiLang(formData, "answer");
  return {
    questionAz: stripTags(question.questionAz),
    questionEn: stripTags(question.questionEn),
    questionRu: stripTags(question.questionRu),
    answerAz: stripTags(answer.answerAz),
    answerEn: stripTags(answer.answerEn),
    answerRu: stripTags(answer.answerRu),
    order: int(formData, "order"),
  };
}

function validate(data: ReturnType<typeof readForm>): string | null {
  const questionError = requireAllLanguages(data, "question", "Sual");
  if (questionError) return questionError;

  const answerError = requireAllLanguages(data, "answer", "Cavab");
  if (answerError) return answerError;

  return (
    checkMultiLangLength(data, "question", LIMITS.medium, "Sual") ??
    checkMultiLangLength(data, "answer", LIMITS.long, "Cavab") ??
    checkRange(data.order, 0, 100_000, "Sıra")
  );
}

export async function createFaq(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = validate(data);
  if (error) return { error };

  await prisma.faq.create({ data });

  revalidateSite(LIST_PATH);
  redirect(LIST_PATH);
}

export async function updateFaq(
  id: number,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = validate(data);
  if (error) return { error };

  if (!Number.isInteger(id)) return { error: "Yanlış sorğu." };

  await prisma.faq.update({ where: { id }, data });

  revalidateSite(LIST_PATH);
  redirect(LIST_PATH);
}

export async function deleteFaq(id: number) {
  await requireAdmin();

  if (!Number.isInteger(id)) return;

  await prisma.faq.delete({ where: { id } });
  revalidateSite(LIST_PATH);
}
