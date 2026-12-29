#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> steps(n + 1);
    int x = 0;
    for (int i = 0; i < n; i++) {
        cin >> steps[i];
        if (i % 2 == 0) x ^= steps[i];
    }

    int moves = 0;
    for (int i = 0; x && i < n; i += 2) {
        int wanted = steps[i] ^ x;
        if (wanted < steps[i] || wanted - steps[i] <= steps[i + 1]) moves++;
    }
    cout << moves << '\n';
}
