#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> following(n + 1), detour(n + 1);
    for (int note = 1; note <= n; note++) cin >> following[note] >> detour[note];

    stack<int> open({1});
    while (!open.empty()) {
        int note = open.top();
        open.pop();
        cout << note << ' ';
        if (following[note]) open.push(following[note]);
        if (detour[note]) open.push(detour[note]);
    }
    cout << '\n';
}
