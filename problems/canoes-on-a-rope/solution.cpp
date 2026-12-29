#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> behind(n + 1);
    for (int& canoe : behind) cin >> canoe;

    int before = 0;
    while (true) {
        int last = before, steps = 0;
        while (steps < k && behind[last]) {
            last = behind[last];
            steps++;
        }
        if (steps < k) break;
        int start = behind[before], front = behind[last];
        for (int i = 0, canoe = start; i < k; i++) {
            int next = behind[canoe];
            behind[canoe] = front;
            front = canoe;
            canoe = next;
        }
        behind[before] = last;
        before = start;
    }

    cout << behind[0] << '\n';
    for (int i = 1; i <= n; i++) cout << behind[i] << (i < n ? ' ' : '\n');
}
