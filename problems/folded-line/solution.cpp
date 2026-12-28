#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, start;
    cin >> n >> start;
    vector<int> next(n + 1);
    for (int i = 1; i <= n; i++) cin >> next[i];

    int slow = start, fast = start;
    while (next[next[fast]]) {
        slow = next[slow];
        fast = next[next[fast]];
    }

    int at = next[slow], back = 0;
    next[slow] = 0;
    while (at) {
        int ahead = next[at];
        next[at] = back;
        back = at;
        at = ahead;
    }

    int front = start;
    while (front) {
        if (front != start) cout << ' ';
        cout << front;
        front = next[front];
        if (!back) continue;
        cout << ' ' << back;
        back = next[back];
    }
    cout << '\n';
}
