#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, before;
    cin >> n >> before;
    int up = 1, down = 1;
    for (int i = 1; i < n; i++) {
        int note;
        cin >> note;
        if (note > before) up = down + 1;
        if (note < before) down = up + 1;
        before = note;
    }
    cout << max(up, down) << '\n';
}
