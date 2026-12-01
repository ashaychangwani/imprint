# Instant Domain Search

Two generated tools query Instant Domain Search. Install them with:

```bash
imprint install instant-domain-search --source examples --platform hermes
```

- `check_domain_availability` accepts a comma-separated `domains` string and returns the service's availability and trust fields.
- `search_domain_suggestions` accepts a `query` string and returns related suggestions using a fixed US/San Jose location, extension list, and limit of four.

An independent non-strict audit graded two baseline calls as correct. The availability response returned `unknown` and `low` for all requested names, and the suggestion response was empty. The audit could not verify input-dependent results or availability accuracy. Treat these responses as service observations and confirm a domain's status with a registrar.
