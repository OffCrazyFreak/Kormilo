# Contact and reporting a question

Learners reach us by e-mail. The address lives in one place, `CONTACT_EMAIL` in `src/lib/product/identity.ts`, exposed through `src/lib/contact.ts`, and is a role address (`contact@kormilo.eu`), never a person's.

## Pieces

- `ContactDialog` (`src/components/custom/contact/`) is a small dialog with the address as a `mailto:` link and a ghost copy button. It wraps whatever button opens it, which is passed as `children`. The dialog is `src/components/ui/dialog.tsx`, a vendored shadcn primitive on `radix-ui`.
- `CopyableText` is the text with its copy button and tooltip. It copies through `src/lib/copy-to-clipboard.ts` (async clipboard with a hidden textarea as fallback) and answers with a toast.
- `ContactDialog` is also controlled (`open`, `onOpenChange`, no `children`) for menus: the Podrška row of Postavke (`SupportRow`) opens it from a button.
- `SidebarSupportButton` is the "Podrška" row in the sidebar footer, above the account slot.
- `ReportQuestionButton` (`src/components/custom/question/`) sits next to the prompt in `QuestionView`, so learn, practice and exam all get it. It opens the same dialog with a question text and the question's id (with its own copy button), so a report names the question without a form.

## Traps

- The flag icon already means "mark this question for later" in practice and the exam, so the report button uses another icon.
- A dialog opened from inside a dropdown menu must keep its open state outside the menu content, because the content unmounts when the menu closes.

## Later

A form inside the app, so a report needs no mail client, is the next step; nothing stores reports yet (#117, report form inside the app).

## Security reports

`SECURITY.md` tells people how to report a security problem privately, through GitHub or the contact address. `public/.well-known/security.txt` ([RFC 9116](https://www.rfc-editor.org/rfc/rfc9116.html)) gives the same contacts to anyone who looks on the site itself. The standard recommends an `Expires` date less than a year away, so move it forward before 2027-12-01; after that date readers should not rely on the file.
