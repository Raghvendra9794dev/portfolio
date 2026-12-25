import { deleteMessageAction, markMessageReadAction } from "@/lib/actions/content";
import { getMessages } from "@/lib/queries";

export default async function AdminMessagesPage() {
  const messages = getMessages();

  return (
    <div>
      <h1 className="display text-5xl">Messages</h1>
      <p className="mt-3 mb-8 text-[var(--muted)]">Inbox from the public contact form.</p>
      <div className="space-y-5">
        {messages.length === 0 ? (
          <p className="text-[var(--muted)]">No messages yet.</p>
        ) : (
          messages.map((message) => (
            <article key={message.id} className="glass rounded-[24px] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-[var(--gold)]">{message.read ? "Read" : "New"}</p>
                  <h2 className="mt-1 text-2xl">{message.subject}</h2>
                  <p className="text-sm text-[var(--muted)]">
                    {message.name} · {message.email}
                  </p>
                </div>
                <div className="flex gap-3">
                  {!message.read ? (
                    <form action={markMessageReadAction}>
                      <input type="hidden" name="id" value={message.id} />
                      <button className="text-sm text-[var(--gold)]" type="submit">
                        Mark read
                      </button>
                    </form>
                  ) : null}
                  <form action={deleteMessageAction}>
                    <input type="hidden" name="id" value={message.id} />
                    <button className="text-sm text-red-300" type="submit">
                      Delete
                    </button>
                  </form>
                </div>
              </div>
              <p className="mt-4 whitespace-pre-line leading-7 text-[var(--muted)]">{message.body}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
