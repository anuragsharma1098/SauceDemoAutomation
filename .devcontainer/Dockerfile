# Use official Playwright Docker image with all browsers pre-installed
FROM mcr.microsoft.com/playwright:v1.66.1-noble

# As root: install system packages, let pwuser use sudo without a password
# (for devcontainer compatibility), and install the global npm tools
RUN apt-get update && apt-get install -y \
    openjdk-17-jdk-headless \
    git \
    curl \
    sudo \
    && rm -rf /var/lib/apt/lists/* \
    && echo "pwuser ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers.d/pwuser \
    && chmod 0440 /etc/sudoers.d/pwuser \
    && npm install -g \
    allure-commandline \
    npm@latest \
    typescript

# Switch to pwuser (Playwright image user)
USER pwuser

# Set working directory
WORKDIR /workspace

# Default command
CMD ["/bin/bash"]
