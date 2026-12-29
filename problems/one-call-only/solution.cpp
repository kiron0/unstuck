#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    map<int, int> calls;
    queue<int> line;
    while (n--) {
        int caller;
        cin >> caller;
        if (++calls[caller] == 1) line.push(caller);
        while (!line.empty() && calls[line.front()] > 1) line.pop();
        cout << (line.empty() ? 0 : line.front()) << '\n';
    }
}
