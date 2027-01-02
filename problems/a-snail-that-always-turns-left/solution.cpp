#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> parts(n);
    for (long long& length : parts) cin >> length;
    int i = 2;
    while (i < n && parts[i] > parts[i - 2]) i++;
    if (i < n) {
        long long corner = i >= 4 ? parts[i - 4] : 0;
        if (parts[i] + corner >= parts[i - 2] && i >= 3) parts[i - 1] -= parts[i - 3];
        i++;
    }
    while (i < n && parts[i] < parts[i - 2]) i++;
    cout << (i < n ? i + 1 : 0) << "\n";
}
