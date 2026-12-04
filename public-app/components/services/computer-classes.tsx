import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ClassesGrid } from "./classes-grid";

export async function ComputerClasses() {
  const supabase = createSupabaseServerClient() as any;
  const { data } = await supabase.from("class_items").select("*").eq("active", true).order("sort");
  const { data: st } = await supabase.from("site_settings").select("enabled").eq("key", "classes").maybeSingle();
  if (st && st.enabled === false) return null;
  const items = data ?? [];
  if (items.length === 0) return null;

  return (
    <section className="mt-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground">Computer classes and packages</h2>
          <p className="mt-1 text-sm text-muted-foreground">Tap a class to see what you will learn, then book it.</p>
        </div>
        <a href="https://classes.dmnsolutions.co.ke" className="text-sm font-medium text-primary hover:underline">
          Open the classes site
        </a>
      </div>
      <ClassesGrid items={items} />
    </section>
  );
}
