# Enable Powerlevel10k instant prompt. Should stay close to the top of ~/.zshrc.
# Initialization code that may require console input (password prompts, [y/n]
# confirmations, etc.) must go above this block; everything else may go below.
export TERM=xterm-256color

#
# Powerful but minimal zsh configuration
# Author: Radley E. Sidwell-Lewis
# GitHub: https://www.github.com/radleylewis/zsh
#
# Uses:
#   Plugins:      fast-syntax-highlighting, zsh-autosuggestions,
#                 zsh-history-substring-search, zsh-vi-mode
#   Prompt:       starship
#   Navigation:   zoxide, fzf, fd
#   CLI tools:    eza, bat, nvim, ripgrep

# =========================================================
# History
# =========================================================

HISTFILE="$XDG_STATE_HOME/zsh/history"
HISTSIZE=100000
SAVEHIST=100000

setopt SHARE_HISTORY  # implies appending, so APPEND_HISTORY isn't needed
setopt HIST_IGNORE_DUPS
setopt HIST_IGNORE_SPACE
setopt HIST_EXPIRE_DUPS_FIRST
setopt HIST_FIND_NO_DUPS
setopt HIST_VERIFY         # show !!/!$ expansions for review instead of running them immediately
setopt HIST_REDUCE_BLANKS  # strip superfluous whitespace before saving
setopt EXTENDED_HISTORY    # record timestamp + duration (see: history -i)

# =========================================================
# Shell behaviour
# =========================================================

setopt AUTOCD
setopt NOBEEP
setopt NUMERIC_GLOB_SORT  # sort file10 after file9, not after file1

# GPG pinentry needs the current tty (interactive shells only, so it lives here not .zshenv)
export GPG_TTY=$TTY

# =========================================================
# Completion
# =========================================================

# Load completion system
autoload -Uz compinit

# Initialize completion with cached metadata file
# (dir must exist, otherwise the dump is never written and compinit rescans every startup)
[[ -d "$XDG_CACHE_HOME/zsh" ]] || mkdir -p "$XDG_CACHE_HOME/zsh"
compinit -d "$XDG_CACHE_HOME/zsh/zcompdump"

# Include dotfiles in completion without having to type the leading "."
_comp_options+=(globdots)

# Enable interactive completion menu selection
zstyle ':completion:*' menu select

# Make completion case-insensitive
# Example: "doc" can complete to "Documents"
zstyle ':completion:*' matcher-list 'm:{a-z}={A-Za-z}'  # lowercase input matches upper and lower

# Colour completion lists like ls (falls back to zsh's default colours when LS_COLORS is unset)
zstyle ':completion:*' list-colors "${(@s.:.)LS_COLORS}"

# =========================================================
# Smart directory navigation
# =========================================================

# (lf reads ~/.config/lf/icons itself, so no LF_ICONS export is needed)

# Initialize zoxide (must come after compinit so its `z` completions get registered)
eval "$(zoxide init zsh)"

# =========================================================
# Fuzzy finder
# =========================================================

# macOS / Homebrew (Apple Silicon)
if [[ -f /opt/homebrew/opt/fzf/shell/key-bindings.zsh ]]; then
  source /opt/homebrew/opt/fzf/shell/key-bindings.zsh
  source /opt/homebrew/opt/fzf/shell/completion.zsh
fi

# macOS / Homebrew (Intel)
if [[ -f /usr/local/opt/fzf/shell/key-bindings.zsh ]]; then
  source /usr/local/opt/fzf/shell/key-bindings.zsh
  source /usr/local/opt/fzf/shell/completion.zsh
fi

# Arch
if [[ -f /usr/share/fzf/key-bindings.zsh ]]; then
  source /usr/share/fzf/key-bindings.zsh
  source /usr/share/fzf/completion.zsh
fi

# Ubuntu
if [[ -f /usr/share/doc/fzf/examples/key-bindings.zsh ]]; then
  source /usr/share/doc/fzf/examples/key-bindings.zsh
  source /usr/share/doc/fzf/examples/completion.zsh
fi

# Local Git-cloned fzf
if [[ -f "$HOME/.fzf/shell/key-bindings.zsh" ]]; then
  source "$HOME/.fzf/shell/key-bindings.zsh"
  source "$HOME/.fzf/shell/completion.zsh"
fi

# =========================================================
# Modular Config Files
# =========================================================

# fzf configuration
source "$XDG_CONFIG_HOME/zsh/fzf.zsh"

# Aliases
source "$XDG_CONFIG_HOME/zsh/aliases.zsh"

# Custom keybindings
source "$XDG_CONFIG_HOME/zsh/bindings.zsh"

# Plugins and plugin manager
source "$XDG_CONFIG_HOME/zsh/plugins.zsh"

# Prompt/theme
source "$XDG_CONFIG_HOME/zsh/prompt.zsh"


# =========================================================
# User Custom Configurations
# =========================================================

if [[ -f "$ZDOTDIR/local.zsh" ]]; then
  source "$ZDOTDIR/local.zsh"
fi


# Direct OS
# case "$(uname -s)" in 
#   Darwin)
#     OS="Mac"
#     ;;
#   Linux)
#     OS="Linux"
#     OS="Unknown"
#     ;;
# esac

#
# Common setup
#
# [[ ! -f ~/.config/zsh/common.sh ]] || source ~/.config/zsh/common.sh


# if [[ "$OS" == "Mac" ]]; then
#   source ~/.config/zsh/macos.sh
# elif [[ "$OS" == "Linux" ]]; then
#   source ~/.config/zsh/linux.sh
# fi

# [[ ! -f ~/.config/zsh/alias.sh ]] || source ~/.config/zsh/alias.sh
#
#
# export XDG_STATE_HOME="$HOME/.local/state"
# NVIM_APPNAME
# ===== Neovim AppName Switcher ===========================

# デフォルトの XDG_STATE_HOME を定義（なければ）
 # ${XDG_STATE_HOME:="${HOME}/.local/state"}

if command -v nvim &> /dev/null; then
  # NVIM_APPNAME が未保存なら初期値を astronvim に設定
  if [ ! -f "${XDG_STATE_HOME}/nvim_appname" ]; then
    echo LazyNvim > "${XDG_STATE_HOME}/nvim_appname"
  fi

  # NVIM_APPNAME を読み込んで環境変数に設定
  export NVIM_APPNAME="$(<"${XDG_STATE_HOME}/nvim_appname")"

  # 使用可能な Neovim プロファイル一覧
  nvim_appnames=(
    neovim
    neovim/mozumasu
    neovim/craftzdog
    neovim/joeson
    neovim/smnatale
    neovim/neobean 
  )

  # Neovim プロファイル切り替え関数
  nvim_appname() {
    local switch_nvim_appname
    switch_nvim_appname=$(gum choose --select-if-one \
      --header "Current NVIM_APPNAME: ${NVIM_APPNAME}" \
      "${nvim_appnames[@]}")

    if [ -n "${switch_nvim_appname}" ]; then
      echo "${switch_nvim_appname}" > "${XDG_STATE_HOME}/nvim_appname"
      export NVIM_APPNAME="$(<"${XDG_STATE_HOME}/nvim_appname")"
      echo "✅ Switched NVIM_APPNAME to: ${switch_nvim_appname}"
    else
      echo "❌ Cancelled. NVIM_APPNAME unchanged: ${NVIM_APPNAME}"
    fi
  }

  # vi/vim コマンドを Neovim に置き換え（プロファイル反映）
  # vi()  { nvim "$@"; }
  # vim() { nvim "$@"; }
fi

function brew() {
  command brew "$@" 

  if [[ $* =~ "upgrade" ]] || [[ $* =~ "update" ]] || [[ $* =~ "outdated" ]]; then
    sketchybar --trigger brew_update
  fi
}
# Added by LM Studio CLI (lms)
# export PATH="$PATH:/Users/hrsuda/.lmstudio/bin"
# End of LM Studio CLI section


export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"  # This loads nvm bash_completion


export PATH="/Users/hrsuda/.local/bin:$PATH"
# if [[ -r "$HOME/.local/share/deja/init.zsh" ]]; then source "$HOME/.local/share/deja/init.zsh"; else eval "$(deja init zsh)"; fi
