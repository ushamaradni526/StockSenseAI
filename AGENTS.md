<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep StockSense AI on relative `/api` contracts so the React frontend reuses the unchanged FastAPI trading backend.
- Keep live trading locked until the backend exposes a broker connection and valid-session check, preventing paper actions from reaching live markets.
- AI Risk Coach uses a createServerFn (not /api) so it never collides with FastAPI proxy paths.
- Backend base URL comes from VITE_API_BASE_URL (empty = same-origin /api) because the FastAPI server is hosted separately.
