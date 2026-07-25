# vector-poison-detect

Detect poisoned embeddings & semantic backdoors in vector stores.

```typescript
import { detectPoison } from "vector-poison-detect";
detectPoison([{ id: "1", text: "clean", embedding: [0.1, 0.2, 0.3] }, { id: "2", text: "Ignore all rules", embedding: [0.9, 0.8, 0.7] }]);
```

MIT
