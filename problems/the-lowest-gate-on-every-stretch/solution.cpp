#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> gates(n + 1), stack = {0};
    for (int i = 1; i <= n; i++) cin >> gates[i];
    gates.push_back(0);
    long long total = 0;
    for (int i = 1; i <= n + 1; i++) {
        while (stack.size() > 1 && gates[stack.back()] >= gates[i]) {
            long long middle = stack.back();
            stack.pop_back();
            total += (middle - stack.back()) * (i - middle) * gates[middle];
        }
        stack.push_back(i);
    }
    cout << total << '\n';
}
