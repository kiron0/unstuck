#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

int n;

int core(const string& strip) {
    int start = n / 2;
    while (start > 0 && strip[start - 1] == strip[n - start]) start--;
    return start;
}

int mirrors(const string& front, const string& back) {
    int same = 0;
    while (same < n && front[same] == back[n - 1 - same]) same++;
    int from_left = min(same, n / 2) - max(1, core(back)) + 1;
    int from_right = min(same, (n + 1) / 2 - 1) - max(1, core(front)) + 1;
    return max(0, from_left) + max(0, from_right);
}

int main() {
    string a, b;
    cin >> n >> a >> b;
    cout << mirrors(a, b) + mirrors(b, a) << "\n";
}
