# ~/.config/zsh/prompt.zsh
# Add you own custom prompt here

# ================================================================
# Your custom prompt goes here

export VIRTUAL_ENV_DISABLE_PROMPT=1

FUNCNEST=100

eval "$(starship init zsh)"
export STARSHIP_CACHE=$XDG_CACHE_HOME/starship
export STARSHIP_CONFIG=$XDG_CONFIG_HOME/starship/starship.toml
