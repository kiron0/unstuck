#include <bits/stdc++.h>
using namespace std;

int tiles[100], known[100][100][100];

int best(int first, int last, int waiting) {
    if (first > last) return 0;
    int &result = known[first][last][waiting];
    if (result) return result;
    result = (waiting + 1) * (waiting + 1) + best(first + 1, last, 0);
    for (int next = first + 1; next <= last; next++) {
        if (tiles[next] != tiles[first]) continue;
        result = max(result, best(first + 1, next - 1, 0) + best(next, last, waiting + 1));
    }
    return result;
}

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> tiles[i];
    cout << best(0, n - 1, 0) << '\n';
}
