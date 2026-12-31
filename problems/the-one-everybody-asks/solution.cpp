#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> asks(n + 1), asked(n + 1);
    while (m--) {
        int a, b;
        cin >> a >> b;
        asks[a]++;
        asked[b]++;
    }

    int wise = -1;
    for (int person = 1; person <= n; person++)
        if (asked[person] == n - 1 && asks[person] == 0) wise = person;
    cout << wise << '\n';
}
