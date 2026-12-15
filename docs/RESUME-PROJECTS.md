# Project descriptions — paper résumé ⇄ site

Source of truth: `iman-resume-Azar-1405.pdf` (personal projects section).
Fa and En below are exact mirrors: same facts, same tech, no added claims.
Site content lives in `content/en/projects.yaml`, `content/fa/projects.yaml`,
`content/shared/projects.yaml` — keep all three in sync with this file.

## 1. IDICorp Service Console

- Tech: React · TypeScript · Redux Toolkit · WebSocket · MUI
- Demo: https://idicrop-challenge.vercel.app/

**FA**
- پیاده‌سازی داشبورد تعاملی با اتصال به API و سرویس‌های مبتنی بر WebSocket، شامل تسک‌ها، ماشین‌حساب و سرویس Echo Text.
- مدیریت state و فرآیند احراز هویت با Redux Toolkit و پیاده‌سازی جریان ارتباطی سرویس‌های HTTP و WebSocket.
- پیاده‌سازی Proxy برای مدیریت درخواست‌های API، رفع محدودیت‌های CORS و سازگارسازی ارتباط با بک‌اند در محیط Deployment.

**EN**
- Implemented an interactive dashboard connected to APIs and WebSocket-based services, including tasks, a calculator, and an Echo Text service.
- State management and authentication flow with Redux Toolkit; HTTP and WebSocket communication flows.
- Proxy for API requests — resolving CORS limitations and adapting backend communication in the deployment environment.

## 2. Legal Admin Panel — پنل مدیریت فرآیندهای حقوقی

- Tech: React · TypeScript · UI Architecture · RTL
- Repo: https://github.com/imanmajdabadi-js/panel-admin

**FA**
- طراحی و پیاده‌سازی پنل مدیریتی با تمرکز بر گردش کار و مدیریت اطلاعات در حوزه خدمات حقوقی؛ ایده پروژه از پیشینه تحصیلی حقوق و نیازسنجی با وکلا شکل گرفته است.
- توسعه ساختار ماژولار و تفکیک کامپوننت‌های UI از منطق مدیریت داده و state برای توسعه‌پذیری و نگهداشت آسان‌تر.
- پیاده‌سازی رابط فارسی و RTL با ساختاری قابل توسعه برای افزودن قابلیت‌ها و بخش‌های مدیریتی جدید.

**EN**
- Designed and implemented an admin panel focused on workflow and information management in legal services; the project idea came from a law-studies background and needs assessment with lawyers.
- Modular structure separating UI components from data-management and state logic, for easier development and maintenance.
- Persian RTL interface with a structure extensible for new features and admin sections.

## 3. Peygirino — داشبورد مدیریت مشتریان

- Tech: React · TypeScript · Zustand · Tailwind CSS

**FA**
- توسعه داشبورد مدیریت مشتریان بالقوه، پیگیری تعاملات و ساماندهی فرصت‌های فروش در کسب‌وکارهای خدماتی.
- پیاده‌سازی ساختار مدیریت و نمایش اطلاعات مشتریان و وضعیت پیگیری‌ها با Zustand.
- توسعه رابط فارسی و RTL با Tailwind CSS و طراحی ساختار کامپوننتی برای بخش‌های مختلف داشبورد.

**EN**
- Developed a dashboard for managing potential customers, following up interactions, and organizing sales opportunities in service businesses.
- Customer information structure and follow-up status management/display with Zustand.
- Persian RTL interface with Tailwind CSS and a component structure for the different dashboard sections.

## 4. Rooz — برنامه‌ریز روزانه

- Tech: React · TypeScript · Zustand · Three.js
- Demo: https://rooz-gold.vercel.app/

**FA**
- توسعه برنامه‌ریز روزانه با ثبت و ویرایش تسک، دسته‌بندی، تعیین اولویت و مدیریت تسک‌های تکرارشونده.
- پیاده‌سازی state management با Zustand و ذخیره‌سازی در LocalStorage برای حفظ داده‌ها پس از Refresh.
- پیاده‌سازی نمای تقویم و Agenda، فیلتر تسک‌ها، Command Palette و تعاملات سه‌بعدی با React Three Fiber.

**EN**
- Developed a daily planner with task registration and editing, categorization, priority setting, and recurring-task management.
- State management with Zustand; data stored in LocalStorage so it is preserved after refresh.
- Calendar and Agenda views, task filters, Command Palette, and 3D interactions with React Three Fiber.

## 5. Reservation Panel — پنل مدیریت رزرو

- Tech: React · TypeScript · MUI · date-fns-jalali
- Demo: https://reservation-panel-delta.vercel.app/

**FA**
- توسعه پنل مدیریت رزرو با قابلیت ثبت، نمایش و مدیریت رزروها در رابط فارسی و RTL.
- پیاده‌سازی UI با Material UI، پشتیبانی از تقویم شمسی و مدیریت تاریخ‌ها با date-fns-jalali.
- توسعه کامپوننت‌های ماژولار و رابط Responsive برای دسترسی در ابعاد مختلف صفحه‌نمایش.

**EN**
- Developed a reservation management panel for registering, displaying, and managing reservations in a Persian RTL interface.
- UI with Material UI; Jalali calendar support and date management with date-fns-jalali.
- Modular components and a responsive interface for different screen sizes.
