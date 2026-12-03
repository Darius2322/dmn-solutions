# Task (work on the staging branch only)

Supabase tables already exist: class_items (kind class/package, name, summary,
learn [one item per line], level, price_text, logo_letter, logo_color, photo_url,
sort, active) and class_bookings (full_name, phone, email, choice_type,
choice_name, mode, preferred_time, notes, status default 'new').
The public classes site is separate: https://classes.dmnsolutions.co.ke

1. PUBLIC SITE: under Services add a Computer section that lists class_items
   (classes + packages) as tiles with logo or photo. Tapping a tile opens a details
   card (what you will learn, level, price). The Book button opens a card (not a
   plain form) that saves into class_bookings. Link also to the classes site.
2. ADMIN APP (dmn-solution-admin-app): add a Classes page with full add / edit /
   hide / reorder for class_items, a list of class_bookings with a status field
   (new, contacted, confirmed), and a button that opens
   https://classes.dmnsolutions.co.ke. Use the existing admin login and server-side
   Supabase service role, matching the existing patterns.
3. Notify the admin of new class_bookings the same way existing request
   notifications work.
4. Build, commit and push to staging.

## Services and revamp
5. SERVICES SECTION: remove the boxed card styling around each service. Replace the
   current AI-looking thumbnails with real photographs (local files in
   public/images/services/, with a plain neutral fallback if a file is missing).
6. REVAMP the main site: cleaner modern layout, better spacing and typography, strong
   mobile layout, faster loading, and clear paths to Services, Classes
   (classes.dmnsolutions.co.ke) and the founder portfolio (me.dmnsolutions.co.ke).
   Keep all existing functionality, the admin and Supabase data untouched.
