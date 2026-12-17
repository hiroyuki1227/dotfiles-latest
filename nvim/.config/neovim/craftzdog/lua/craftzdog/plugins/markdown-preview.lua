-- Filename: ~/github/dotfiles-latest/neovim/neobean/lua/plugins/markdown-preview.lua
-- Neovim 0.13 / vim.pack 用（LazyVim・lazy.nvim 不使用）

-- 1. プレビュー用変数を事前設定
vim.g.mkdp_page_title = "${name}"
vim.g.mkdp_theme = "dark"
vim.g.mkdp_markdown_css = vim.fn.expand("~/.config/neovim/markdown.css")

-- 2. Neovim 標準の vim.pack でプラグインを追加
vim.pack.add({
	"https://github.com/iamcco/markdown-preview.nvim",
})

-- 3. Markdown ファイルを開いた際にキーマップを設定
vim.api.nvim_create_autocmd("FileType", {
	pattern = "markdown",
	callback = function(ev)
		vim.keymap.set("n", "<leader>mp", "<cmd>MarkdownPreviewToggle<cr>", {
			buffer = ev.buf,
			silent = true,
			desc = "Markdown Preview",
		})
	end,
})
