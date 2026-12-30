#include <bits/stdc++.h>
using namespace std;

int main() {
    int k;
    string digits;
    cin >> k >> digits;
    int n = int(digits.size());
    vector<int> ways(n + 1);
    ways[0] = 1;
    for (int start = 0; start < n; start++) {
        int page = 0;
        for (int end = start; end < n; end++) {
            page = page * 10 + digits[end] - '0';
            if (page < 1 || page > k) break;
            ways[end + 1] = (ways[end + 1] + ways[start]) % 1000000007;
        }
    }
    cout << ways[n] << '\n';
}
