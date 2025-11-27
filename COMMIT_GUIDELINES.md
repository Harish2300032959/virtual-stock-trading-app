# Commit Message Guidelines

## Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

## Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

## Examples

### Simple
```
feat: add stock search functionality
```

### With scope
```
feat(portfolio): add buy/sell modal
```

### With body
```
fix(auth): resolve token expiration issue

The authentication token was expiring too quickly. Updated
the token refresh logic to handle expiration gracefully.
```

### Breaking change
```
feat(api): change stock endpoint structure

BREAKING CHANGE: The /api/stocks endpoint now returns data
in a different format. Update your API clients accordingly.
```

## Best Practices
- Use imperative mood ("add" not "added" or "adds")
- Keep subject line under 50 characters
- Capitalize first letter of subject
- No period at end of subject line
- Reference issues/PRs in footer: `Closes #123`

